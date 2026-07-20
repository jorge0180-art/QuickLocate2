import {
  Component,
  AfterViewInit,
  ViewChild,
  ElementRef
} from '@angular/core';

import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';



import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonInput
} from '@ionic/angular/standalone';


import * as L from 'leaflet';

import 'leaflet-routing-machine';


import { LocationService } from '../services/location';
import { BusquedaService } from '../services/busqueda';
import { FavoritosService } from '../services/favoritos';



@Component({

selector:'app-home',

standalone:true,

templateUrl:'./home.page.html',

styleUrls:['./home.page.scss'],


imports:[

CommonModule,
FormsModule,

IonHeader,
IonToolbar,
IonTitle,
IonContent,
IonCard,
IonCardHeader,
IonCardTitle,
IonCardContent,
IonButton,
IonIcon,
IonInput

]

})


export class HomePage implements AfterViewInit {



@ViewChild('mapa')

mapaElemento!: ElementRef;



mapa!:L.Map;


marcador!:L.Marker;


ruta:any;



origenRuta={

lat:19.4517,

lng:-70.6970

};



ubicacion="Sin ubicación";


textoBusqueda="";


resultadoBusqueda="";


distancia="";


tiempoRuta="";


latitud!:number;


longitud!:number;



constructor(

private locationService:LocationService,

private busquedaService:BusquedaService,

private favoritosService:FavoritosService,

private router:Router


){



const icono=L.icon({

iconUrl:'assets/leaflet/marker-icon.png',

iconRetinaUrl:'assets/leaflet/marker-icon-2x.png',

shadowUrl:'assets/leaflet/marker-shadow.png',

iconSize:[25,41],

iconAnchor:[12,41],

popupAnchor:[1,-34],

shadowSize:[41,41]


});


L.Marker.prototype.options.icon=icono;


}






ngAfterViewInit(){


setTimeout(()=>{


this.mapa=L.map(

this.mapaElemento.nativeElement

)


.setView(

[

this.origenRuta.lat,

this.origenRuta.lng

],

13

);



L.tileLayer(

'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',

{

attribution:'© OpenStreetMap',

maxZoom:19

}

)

.addTo(this.mapa);



setTimeout(()=>{

this.mapa.invalidateSize();

},500);



},500);



}








async obtenerUbicacion(){


try{


const posicion=

await this.locationService.obtenerUbicacion();



const lat=

posicion.coords.latitude;



const lng=

posicion.coords.longitude;



this.ubicacion=

`
Latitud: ${lat}

Longitud: ${lng}
`;



this.mapa.setView(

[lat,lng],

16

);



if(this.marcador){

this.mapa.removeLayer(this.marcador);

}



this.marcador=

L.marker(

[lat,lng]

)

.addTo(this.mapa)

.bindPopup(

"¡Estás aquí!"

)

.openPopup();



}



catch(error){


console.error(error);


this.ubicacion="No se pudo obtener ubicación";


}


}









async buscarUbicacion(){


try{


const lugar=

await this.busquedaService.buscarLugar(

this.textoBusqueda

);



this.resultadoBusqueda=

lugar.nombre;



this.latitud=

lugar.latitud;



this.longitud=

lugar.longitud;





this.mapa.setView(

[

this.latitud,

this.longitud

],

16

);




if(this.marcador){

this.mapa.removeLayer(

this.marcador

);

}




this.marcador=

L.marker(

[

this.latitud,

this.longitud

]

)

.addTo(this.mapa)

.bindPopup(

lugar.nombre

)

.openPopup();





this.crearRuta(

this.latitud,

this.longitud

);



}



catch(error){


console.error(error);


this.resultadoBusqueda=

"Lugar no encontrado";


}



}









async guardarFavorito(){

  if(!this.resultadoBusqueda){

    alert("Primero busca un lugar");

    return;

  }

  const favorito = {

    nombre: this.resultadoBusqueda,

    latitud: this.latitud,

    longitud: this.longitud,

    fecha: new Date()

  };

  await this.favoritosService.guardarFavorito(favorito);

  alert("Lugar agregado a favoritos");

}








crearRuta(

latDestino:number,

lngDestino:number

){



if(this.ruta){


this.mapa.removeControl(

this.ruta

);


}





this.ruta=

L.Routing.control({


waypoints:[


L.latLng(

this.origenRuta.lat,

this.origenRuta.lng

),



L.latLng(

latDestino,

lngDestino

)


],



routeWhileDragging:false,

addWaypoints:false,

draggableWaypoints:false,

showAlternatives:true,

language:'es'


} as any)



.on(

'routesfound',

(e:any)=>{


const ruta=e.routes[0];


const metros=ruta.summary.totalDistance;


const segundos=ruta.summary.totalTime;



this.distancia=

(

metros/1000

)

.toFixed(2)

+" km";



this.tiempoRuta=

Math.round(

segundos/60

)

+" minutos";



}

)



.addTo(this.mapa);



}








async compartirUbicacion(){


const mensaje=`

📍 QuickLocate

Lugar:

${this.resultadoBusqueda}


Mapa:

https://www.google.com/maps?q=${this.latitud},${this.longitud}

`;



if(navigator.share){


await navigator.share({

title:"QuickLocate",

text:mensaje

});


}


}








irPerfil(){


this.router.navigate([

'/perfil'

]);


}





irFavoritos(){


this.router.navigate([

'/favoritos'

]);


}

irNoticias(){

  this.router.navigate([
    '/noticias'
  ]);

}



}