import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonCard,
  IonCardContent,
  IonInput,
  IonButton,
  IonIcon,
  IonText
} from '@ionic/angular/standalone';

import { Router } from '@angular/router';

import { UsuarioService } from '../services/usuario';


@Component({

  selector:'app-login',

  templateUrl:'./login.page.html',

  styleUrls:['./login.page.scss'],

  standalone:true,

  imports:[

    CommonModule,

    FormsModule,

    IonContent,

    IonCard,

    IonCardContent,

    IonInput,

    IonButton,

    IonIcon,

    IonText

  ]

})


export class LoginPage {


  correo:string = '';

  password:string = '';

  mensaje = '';



  constructor(

    private usuarioService:UsuarioService,

    private router:Router

  ){}





  ingresar(){



    if(

      this.correo.trim()==='' ||

      this.password.trim()===''

    ){

      this.mensaje =

      "Debe completar todos los campos";

      return;

    }



    const usuario = {


      nombre:

      this.correo.split('@')[0],


      correo:

      this.correo,


      password:

      this.password


    };



    this.usuarioService.guardarUsuario(

      usuario

    );



    this.mensaje =

    "Inicio de sesión correcto";



    setTimeout(()=>{


      this.router.navigate([

        '/home'

      ]);


    },800);



  }






  irRegistro(){


    this.router.navigate([

      '/registro'

    ]);


  }



}