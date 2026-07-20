import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import {
IonContent,
IonHeader,
IonTitle,
IonToolbar,
IonButton,
IonIcon,
IonCard,
IonCardHeader,
IonCardTitle,
IonCardContent
} from '@ionic/angular/standalone';

import { Router } from '@angular/router';

import { FavoritosService } from '../services/favoritos';

@Component({

selector:'app-favoritos',

standalone:true,

templateUrl:'./favoritos.page.html',

styleUrls:['./favoritos.page.scss'],

imports:[

CommonModule,

IonContent,

IonHeader,

IonTitle,

IonToolbar,

IonButton,

IonIcon,

IonCard,

IonCardHeader,

IonCardTitle,

IonCardContent

]

})

export class FavoritosPage implements OnInit{

favoritos:any[]=[];

constructor(

private favoritosService:FavoritosService,

private router:Router

){}

async ngOnInit(){

this.favoritos = await this.favoritosService.obtenerFavoritos();

}

async eliminar(indice:number){

await this.favoritosService.eliminarFavorito(indice);

this.favoritos = await this.favoritosService.obtenerFavoritos();

}

volver(){

this.router.navigate(['/home']);

}

}