import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton
} from '@ionic/angular/standalone';

import { Router } from '@angular/router';

import { NoticiasService } from '../services/noticias';


@Component({

  selector:'app-noticias',

  standalone:true,

  templateUrl:'./noticias.page.html',

  styleUrls:['./noticias.page.scss'],

  imports:[

    CommonModule,

    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,

    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,

    IonButton

  ]

})


export class NoticiasPage implements OnInit {


  noticias:any[]=[];

  cargando=true;

  error=false;



  constructor(

    private noticiasService: NoticiasService,

    private router: Router

  ){}



  ngOnInit(){


    try{


      this.noticias = this.noticiasService.obtenerNoticias();


    }

    catch(error){


      console.error(

        "Error cargando noticias:",

        error

      );


      this.error=true;


    }


    this.cargando=false;


  }




  volver(){


    this.router.navigate([

      '/home'

    ]);


  }


}