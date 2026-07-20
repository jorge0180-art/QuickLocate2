import { bootstrapApplication } from '@angular/platform-browser';

import { RouteReuseStrategy, provideRouter } from '@angular/router';

import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { provideHttpClient } from '@angular/common/http';


import { addIcons } from 'ionicons';

import {

locationOutline,
personOutline,
starOutline,
saveOutline,
logOutOutline,
shareSocialOutline,
arrowBackOutline,
createOutline,
cameraOutline


} from 'ionicons/icons';

import { routes } from './app/app.routes';

import { AppComponent } from './app/app.component';

import { importProvidersFrom } from '@angular/core';

import { IonicStorageModule } from '@ionic/storage-angular';


addIcons({

locationOutline,
personOutline,
starOutline,
saveOutline,
logOutOutline,
shareSocialOutline,
arrowBackOutline,
createOutline,
cameraOutline

});



bootstrapApplication(AppComponent,{

 providers:[

   {

    provide:RouteReuseStrategy,

    useClass:IonicRouteStrategy

   },

   provideIonicAngular(),

   provideRouter(routes),

   provideHttpClient(),

   importProvidersFrom(
     IonicStorageModule.forRoot()
   )

 ]

});