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

import { Router, RouterLink } from '@angular/router';

import { UsuarioService } from '../services/usuario';


@Component({

  selector:'app-login',

  templateUrl:'./login.page.html',

  styleUrls:['./login.page.scss'],

  standalone:true,

  imports:[

    CommonModule,

    FormsModule,
    RouterLink,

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





  async ingresar() {
    if (!this.correo.trim() || !this.password.trim()) {
      this.mensaje = 'Debe completar todos los campos';
      return;
    }

    try {
      const autorizado = await this.usuarioService.iniciarSesion(this.correo, this.password);
      if (!autorizado) {
        this.mensaje = 'El correo o la contraseña no coinciden';
        return;
      }
      this.password = '';
      this.mensaje = '';
      await this.router.navigate(['/home']);
    } catch {
      this.mensaje = 'No se pudo acceder al almacenamiento local';
    }
  }
}
