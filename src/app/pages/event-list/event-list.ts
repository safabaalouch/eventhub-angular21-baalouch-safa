
import { Component, signal, computed, inject } from '@angular/core';
import { EventCard } from '../../components/event-card/event-card';
import { EventService } from '../../services/event.service';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventList {


  private eventService = inject(EventService);

  // Lire les données du service
  events = this.eventService.events;
  favorites = this.eventService.favorites;

  eventCount = this.eventService.eventCount;
  favoriteCount = this.eventService.favoriteCount;
  freeEventCount = this.eventService.freeEventCount;

  // Catégorie sélectionnée
  selectedCategory = signal<string>('Tous');

 
  filteredEvents = computed(() => {

    if (this.selectedCategory() === 'Tous') {
      return this.events();
    }

    return this.events().filter(
      e => e.category === this.selectedCategory()
    );

  });


  changeCategory(category: string) {
    this.selectedCategory.set(category);
  }

  toggleFavorite(id: number) {
    this.eventService.toggleFavorite(id);
  }

 
  deleteEvent(id: number) {

    const confirmation = confirm(
      'Voulez-vous vraiment supprimer cet événement ?'
    );

    if (confirmation) {
      this.eventService.deleteEvent(id);
    }

  }

}
