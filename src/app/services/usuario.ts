import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private storage!: Storage;

  constructor(
    private storageIonic: Storage
  ) {}

  async init() {

    if (!this.storage) {
      this.storage = await this.storageIonic.create();
    }

  }

  //=========================
  // REGISTRAR USUARIO
  //=========================

  async registrarUsuario(usuario:any){

    await this.init();

    let usuarios = await this.storage.get('usuarios');

    if(!usuarios){
      usuarios = [];
    }

    usuarios.push(usuario);

    await this.storage.set(
      'usuarios',
      usuarios
    );

  }

  //=========================
  // BUSCAR USUARIO
  //=========================

  async buscarUsuario(correo:string){

    await this.init();

    const usuarios =
      await this.storage.get('usuarios');

    if(!usuarios){
      return null;
    }

    return usuarios.find(
      (u:any)=>u.correo===correo
    );

  }

  //=========================
  // GUARDAR SESIÓN ACTUAL
  //=========================

  async guardarUsuario(usuario:any){

    await this.init();

    await this.storage.set(
      'usuario',
      usuario
    );

  }

  //=========================
  // OBTENER SESIÓN
  //=========================

  async obtenerUsuario(){

    await this.init();

    return await this.storage.get(
      'usuario'
    );

  }

  //=========================
  // ACTUALIZAR PERFIL
  //=========================

  async actualizarUsuario(usuario:any){

    await this.init();

    await this.storage.set(
      'usuario',
      usuario
    );

    let usuarios =
      await this.storage.get('usuarios');

    if(usuarios){

      const indice = usuarios.findIndex(
        (u:any)=>u.correo===usuario.correo
      );

      if(indice!=-1){

        usuarios[indice]=usuario;

        await this.storage.set(
          'usuarios',
          usuarios
        );

      }

    }

  }

  //=========================
  // CERRAR SESIÓN
  //=========================

  async cerrarSesion(){

    await this.init();

    await this.storage.remove(
      'usuario'
    );

  }

}