import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { UsuarioService } from './services/usuario';

const requiereSesion: CanActivateFn = async () => {
  const usuarios = inject(UsuarioService);
  const router = inject(Router);
  try {
    return (await usuarios.obtenerUsuario()) ? true : router.createUrlTree(['/login']);
  } catch {
    return router.createUrlTree(['/login']);
  }
};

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
    canActivate: [requiereSesion],
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage)
  },

  {
    path: 'perfil',
    canActivate: [requiereSesion],
    loadComponent: () =>
      import('./perfil/perfil.page').then(m => m.PerfilPage)
  },

  {
    path: 'favoritos',
    canActivate: [requiereSesion],
    loadComponent: () =>
      import('./favoritos/favoritos.page').then(m => m.FavoritosPage)
  },

  {
    path: 'noticias',
    canActivate: [requiereSesion],
    loadComponent: () =>
      import('./noticias/noticias.page').then(m => m.NoticiasPage)
  }

];