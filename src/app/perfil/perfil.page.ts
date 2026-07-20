import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonInput,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';

import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

import { UsuarioService } from '../services/usuario';

import { Router } from '@angular/router';


@Component({

  selector: 'app-perfil',

  standalone: true,

  templateUrl: './perfil.page.html',

  styleUrls: ['./perfil.page.scss'],

  imports: [

    CommonModule,

    FormsModule,

    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,

    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,

    IonInput,

    IonButton,

    IonIcon

  ]

})


export class PerfilPage implements OnInit {


  usuario: any = {

    nombre: '',
    correo: '',
    telefono: '',
    carrera: '',
    foto: ''

  };


  modoEdicion: boolean = false;


  usuarioTemporal: any;



  constructor(

    private usuarioService: UsuarioService,

    private router: Router

  ) {}



  async ngOnInit() {


    try {


      const datos = await this.usuarioService.obtenerUsuario();


      if (datos) {


        this.usuario = datos;


      }


    }

    catch (error) {


      console.error(

        "Error cargando usuario:",

        error

      );


    }


  }




  async tomarFoto() {


    try {


      const imagen = await Camera.getPhoto({


        quality: 90,


        allowEditing: true,


        resultType: CameraResultType.DataUrl,


        source: CameraSource.Camera


      });



      this.usuario.foto = imagen.dataUrl;



      await this.usuarioService.actualizarUsuario(

        this.usuario

      );



      alert(

        "Foto actualizada correctamente"

      );


    }

    catch(error) {


      console.error(

        "Error tomando foto:",

        error

      );


    }


  }





  editarPerfil() {


    this.usuarioTemporal = {


      ...this.usuario


    };


    this.modoEdicion = true;


  }






  async guardarCambios() {


    try {


      await this.usuarioService.actualizarUsuario(


        this.usuario


      );



      this.modoEdicion = false;



      alert(

        "Perfil actualizado correctamente"

      );


    }

    catch(error) {


      console.error(

        "Error actualizando perfil:",

        error

      );


    }


  }






  cancelarEdicion() {


    if(this.usuarioTemporal) {


      this.usuario = {


        ...this.usuarioTemporal


      };


    }


    this.modoEdicion = false;


  }







  async cerrarSesion() {


    await this.usuarioService.cerrarSesion();



    this.router.navigate([

      '/login'

    ]);


  }



}
