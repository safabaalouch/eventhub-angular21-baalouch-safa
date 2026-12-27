import { Component } from '@angular/core';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>404 - Page introuvable</h1>

    <a routerLink="/events">
      Retour aux événements
    </a>
  `
})
export class NotFound {}