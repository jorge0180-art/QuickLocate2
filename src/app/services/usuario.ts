
import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

interface PerfilUsuario {
  nombre: string;
  correo: string;
  telefono: string;
  carrera: string;
  foto: string;
}

interface UsuarioGuardado extends PerfilUsuario {
  salt?: string;
  passwordHash?: string;
  password?: string;
}

type RegistroUsuario = Pick<PerfilUsuario, 'nombre' | 'correo' | 'telefono'> & {
  password: string;
};

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private almacenamiento?: Promise<Storage>;

  constructor(private storageIonic: Storage) {}

  private obtenerAlmacenamiento(): Promise<Storage> {
    this.almacenamiento ??= this.storageIonic.create().then(async storage => {
      const usuarios: UsuarioGuardado[] = (await storage.get('usuarios')) ?? [];
      if (usuarios.some(usuario => typeof usuario.password === 'string')) {
        const migrados = await Promise.all(usuarios.map(usuario => {
          const { password, ...perfil } = usuario;
          return typeof password === 'string'
            ? this.protegerPassword(this.aPerfil(perfil), password)
            : perfil;
        }));
        await storage.set('usuarios', migrados);
      }

      // Las versiones anteriores almacenaban una sesión sin comprobar las credenciales.
      const sesion = await storage.get('usuario');
      if (sesion && typeof sesion !== 'string') {
        await storage.remove('usuario');
      }
      return storage;
    }).catch(error => {
      this.almacenamiento = undefined;
      throw error;
    });
    return this.almacenamiento;
  }

  private aPerfil(usuario: Partial<PerfilUsuario>): PerfilUsuario {
    return {
      nombre: usuario.nombre ?? '',
      correo: (usuario.correo ?? '').trim().toLowerCase(),
      telefono: usuario.telefono ?? '',
      carrera: usuario.carrera ?? '',
      foto: usuario.foto ?? '',
    };
  }

  private async calcularHash(password: string, salt: string): Promise<string> {
    const clave = await crypto.subtle.importKey(
      'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'],
    );
    const bits = await crypto.subtle.deriveBits({
      name: 'PBKDF2',
      hash: 'SHA-256',
      iterations: 600_000,
      salt: Uint8Array.from(atob(salt), caracter => caracter.charCodeAt(0)),
    }, clave, 256);
    return btoa(String.fromCharCode(...new Uint8Array(bits)));
  }

  private async protegerPassword(perfil: PerfilUsuario, password: string): Promise<UsuarioGuardado> {
    const salt = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
    return { ...perfil, salt, passwordHash: await this.calcularHash(password, salt) };
  }

  async registrarUsuario(usuario: RegistroUsuario): Promise<boolean> {
    const storage = await this.obtenerAlmacenamiento();
    const perfil = this.aPerfil(usuario);
    const protegido = await this.protegerPassword(perfil, usuario.password);
    const usuarios: UsuarioGuardado[] = (await storage.get('usuarios')) ?? [];
    if (usuarios.some(registrado => this.aPerfil(registrado).correo === perfil.correo)) {
      return false;
    }
    await storage.set('usuarios', [...usuarios, protegido]);
    return true;
  }

  async iniciarSesion(correo: string, password: string): Promise<boolean> {
    const storage = await this.obtenerAlmacenamiento();
    const usuarios: UsuarioGuardado[] = (await storage.get('usuarios')) ?? [];
    const registrado = usuarios.find(usuario => this.aPerfil(usuario).correo === correo.trim().toLowerCase());
    if (!registrado?.salt || !registrado.passwordHash ||
        await this.calcularHash(password, registrado.salt) !== registrado.passwordHash) {
      return false;
    }
    await storage.set('usuario', this.aPerfil(registrado).correo);
    return true;
  }

  async obtenerUsuario(): Promise<PerfilUsuario | null> {
    const storage = await this.obtenerAlmacenamiento();
    const sesion: string | null = await storage.get('usuario');
    const usuarios: UsuarioGuardado[] = (await storage.get('usuarios')) ?? [];
    const usuario = usuarios.find(registrado => this.aPerfil(registrado).correo === sesion);
    return usuario ? this.aPerfil(usuario) : null;
  }

  async actualizarUsuario(usuario: PerfilUsuario): Promise<void> {
    const storage = await this.obtenerAlmacenamiento();
    const sesion: string | null = await storage.get('usuario');
    const usuarios: UsuarioGuardado[] = (await storage.get('usuarios')) ?? [];
    const indice = usuarios.findIndex(registrado => this.aPerfil(registrado).correo === sesion);
    if (indice === -1) {
      throw new Error('La sesión local no está activa.');
    }
    const perfil = this.aPerfil(usuario);
    if (!perfil.correo || usuarios.some((registrado, posicion) =>
      posicion !== indice && this.aPerfil(registrado).correo === perfil.correo)) {
      throw new Error('El correo es obligatorio y debe ser único.');
    }
    usuarios[indice] = { ...usuarios[indice], ...perfil };
    await storage.set('usuarios', usuarios);
    await storage.set('usuario', perfil.correo);
  }

  async cerrarSesion(): Promise<void> {
    const storage = await this.obtenerAlmacenamiento();
    await storage.remove('usuario');
  }
}
