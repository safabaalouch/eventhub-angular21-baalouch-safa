import { Component, input, computed } from '@angular/core';

import { EVENTS } from '../../data/events';

import { DatePipe, CurrencyPipe } from '@angular/common';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [DatePipe, CurrencyPipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetails {

  
  id = input<string>();


  event = computed(() =>
    EVENTS.find(e => e.id === Number(this.id()))
  );

}