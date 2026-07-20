import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class FavoritosService {

  private storage!: Storage;

  constructor(private storageIonic: Storage) {}

  async init() {

    if (!this.storage) {
      this.storage = await this.storageIonic.create();
    }

  }

  async obtenerFavoritos() {

    await this.init();

    return (await this.storage.get('favoritos')) || [];

  }

  async guardarFavorito(favorito: any) {

    await this.init();

    const favoritos = await this.obtenerFavoritos();

    favoritos.push(favorito);

    await this.storage.set('favoritos', favoritos);

  }

  async eliminarFavorito(indice: number) {

    await this.init();

    const favoritos = await this.obtenerFavoritos();

    favoritos.splice(indice, 1);

    await this.storage.set('favoritos', favoritos);

  }

}