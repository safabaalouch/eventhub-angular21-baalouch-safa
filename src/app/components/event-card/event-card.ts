import { Component, input, output } from '@angular/core';
import { Event } from '../../models/event.model';

import { DatePipe, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [DatePipe, CurrencyPipe, UpperCasePipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css'
})
export class EventCard {

  // recevoir événement du parent
  event = input.required<Event>();

  // recevoir état favori
  isFavorite = input<boolean>(false);

  // envoyer événement au parent
  favoriteToggled = output<number>();

  // cliquer sur favori
  toggleFavorite() {
    this.favoriteToggled.emit(this.event().id);
  }
  // Envoyer l'ID de l'événement à supprimer
deleteRequested = output<number>();

deleteEvent() {
  this.deleteRequested.emit(this.event().id);
}

}