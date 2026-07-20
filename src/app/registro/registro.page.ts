import { Component } from '@angular/core';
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
  IonButton
} from '@ionic/angular/standalone';

import { Router } from '@angular/router';

import { UsuarioService } from '../services/usuario';

@Component({

  selector:'app-registro',

  standalone:true,

  templateUrl:'./registro.page.html',

  styleUrls:['./registro.page.scss'],

  imports:[

    CommonModule,

    FormsModule,

    IonContent,

    IonHeader,

    IonToolbar,

    IonTitle,

    IonCard,

    IonCardHeader,

    IonCardTitle,

    IonCardContent,

    IonInput,

    IonButton

  ]

})

export class RegistroPage {


usuario = {

nombre:'',

correo:'',

telefono:'',

password:'',

confirmar:''

};



constructor(

private usuarioService:UsuarioService,

private router:Router

){}





async registrarse(){



if(

this.usuario.nombre=='' ||

this.usuario.correo=='' ||

this.usuario.telefono=='' ||

this.usuario.password=='' ||

this.usuario.confirmar==''

){

alert("Debe completar todos los campos");

return;

}



if(

this.usuario.password !=

this.usuario.confirmar

){

alert("Las contraseñas no coinciden");

return;

}



const existe =

await this.usuarioService.buscarUsuario(

this.usuario.correo

);



if(existe){

alert("Ese correo ya está registrado");

return;

}



await this.usuarioService.registrarUsuario({

nombre:this.usuario.nombre,

correo:this.usuario.correo,

telefono:this.usuario.telefono,

password:this.usuario.password

});



alert(

"Usuario registrado correctamente"

);



this.router.navigate([

'/login'

]);


}





irLogin(){

this.router.navigate([

'/login'

]);

}


}