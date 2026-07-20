import { Injectable } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root'
})
export class LocationService {


  async obtenerUbicacion() {


    // ===============================
    // WEB - CHROME
    // ===============================
    if (Capacitor.getPlatform() === 'web') {


      console.log(
        "Usando ubicación fija de Santiago"
      );


      return {

        coords: {

          latitude: 19.4517,

          longitude: -70.6970

        }

      };


    }



    // ===============================
    // ANDROID
    // ===============================


    await Geolocation.requestPermissions();


    const posicion =
    await Geolocation.getCurrentPosition({

      enableHighAccuracy:true,

      timeout:10000

    });


    return posicion;


  }


}