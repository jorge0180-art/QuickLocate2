import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'splash',
    pathMatch: 'full'
  },

  {
    path: 'splash',
    loadComponent: () =>
      import('./splash/splash.page').then(m => m.SplashPage)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./login/login.page').then(m => m.LoginPage)
  },

  {
    path: 'registro',
    loadComponent: () =>
      import('./registro/registro.page').then(m => m.RegistroPage)
  },

  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage)
  },

  {
    path: 'perfil',
    loadComponent: () =>
      import('./perfil/perfil.page').then(m => m.PerfilPage)
  },

  {
    path: 'favoritos',
    loadComponent: () =>
      import('./favoritos/favoritos.page').then(m => m.FavoritosPage)
  },

  {
    path: 'noticias',
    loadComponent: () =>
      import('./noticias/noticias.page').then(m => m.NoticiasPage)
  }

];