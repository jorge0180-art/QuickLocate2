import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class NoticiasService {


  constructor() {}



  obtenerNoticias() {


    return [

      {
        title: 'Nueva actualización de QuickLocate2',
        body: 'La aplicación funciona correctamente.'
      },


      {
        title: 'Noticias del sistema',
        body: 'Módulo de noticias activo.'
      },


      {
        title: 'Nueva función disponible',
        body: 'Se agregaron mejoras a la aplicación móvil.'
      }

    ];


  }


}