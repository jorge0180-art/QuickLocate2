import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import {
  IonContent,
  IonIcon,
  IonSpinner
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-splash',
  standalone: true,
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  imports: [
    IonContent,
    IonIcon,
    IonSpinner
  ]
})
export class SplashPage implements OnInit {

  constructor(
    private router: Router
  ) {}

  ngOnInit(): void {

    setTimeout(() => {

      this.router.navigate([
        '/login'
      ]);

    }, 3000);

  }

}