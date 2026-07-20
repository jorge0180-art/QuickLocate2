import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BusquedaService {


  async buscarLugar(nombre: string) {

    const url =
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(nombre)}`;


    const respuesta = await fetch(url, {

      headers: {
        'Accept-Language': 'es'
      }

    });


    const datos = await respuesta.json();


    if (datos.length === 0) {

      throw new Error("Lugar no encontrado");

    }


    return {

      nombre: datos[0].display_name,

      latitud: Number(datos[0].lat),

      longitud: Number(datos[0].lon)

    };


  }


}