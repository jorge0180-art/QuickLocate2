
import { Storage } from '@ionic/storage-angular';
import { UsuarioService } from './usuario';

describe('UsuarioService', () => {
  let valores: Map<string, unknown>;
  let servicio: UsuarioService;

  beforeEach(() => {
    valores = new Map();
    const storage = {
      create: async () => storage,
      get: async (key: string) => valores.get(key),
      set: async (key: string, value: unknown) => valores.set(key, value),
      remove: async (key: string) => valores.delete(key),
    };
    servicio = new UsuarioService(storage as unknown as Storage);
  });

  it('solo abre sesión con una cuenta local válida y guarda un hash', async () => {
    const cuenta = {
      nombre: 'Persona de prueba', correo: 'demo@example.test', telefono: '5550100',
      password: 'clave-laboratorio',
    };
    expect(await servicio.iniciarSesion(cuenta.correo, cuenta.password)).toBeFalse();
    expect(await servicio.registrarUsuario(cuenta)).toBeTrue();
    expect(await servicio.registrarUsuario(cuenta)).toBeFalse();
    expect(await servicio.iniciarSesion(cuenta.correo, 'incorrecta')).toBeFalse();
    expect(await servicio.iniciarSesion(cuenta.correo, cuenta.password)).toBeTrue();
    expect(valores.get('usuario')).toBe(cuenta.correo);
    expect(JSON.stringify(valores.get('usuarios'))).not.toContain(cuenta.password);
    expect(JSON.stringify(valores.get('usuarios'))).toContain('passwordHash');
    expect((await servicio.obtenerUsuario())?.correo).toBe(cuenta.correo);
    await servicio.cerrarSesion();
    expect(await servicio.obtenerUsuario()).toBeNull();
  }, 20_000);

  it('migra cuentas antiguas y solicita un inicio de sesión nuevo', async () => {
    const antigua = { nombre: 'Prueba', correo: 'anterior@example.test', password: 'clave-antigua' };
    valores.set('usuarios', [antigua]);
    valores.set('usuario', antigua);

    expect(await servicio.obtenerUsuario()).toBeNull();
    expect(await servicio.iniciarSesion(antigua.correo, antigua.password)).toBeTrue();
    expect(JSON.stringify(valores.get('usuarios'))).not.toContain(antigua.password);
  }, 20_000);
});
