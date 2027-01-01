
import { Event } from '../models/event.model';
import { Injectable, signal, computed } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EventService {

  // 1. Liste des événements
  private _events = signal<Event[]>([
    {
      id: 1,
      title: 'Atelier Angular',
      category: 'Atelier',
      date: '2026-12-25',
      place: 'ESPRIT',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200',
      description: 'Découverte Angular 21'
    },
    {
      id: 2,
      title: 'Conférence IA',
      category: 'Conférence',
      date: '2026-12-26',
      place: 'Tunis',
      price: 25,
      imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200',
      description: 'Intelligence artificielle'
    },
    {
      id: 3,
      title: 'Tournoi Football',
      category: 'Sport',
      date: '2026-12-27',
      place: 'Ariana',
      price: 10,
      imageUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1200',
      description: 'Compétition football'
    },
    {
      id: 4,
      title: 'Atelier Python',
      category: 'Atelier',
      date: '2026-12-28',
      place: 'ESPRIT',
      price: 15,
      imageUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200',
      description: 'Apprendre Python'
    },
    {
      id: 5,
      title: 'Conférence Data',
      category: 'Conférence',
      date: '2026-12-29',
      place: 'Tunis',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200',
      description: 'Découvrir la Data Science'
    },
    {
      id: 6,
      title: 'Tournoi Basketball',
      category: 'Sport',
      date: '2026-12-30',
      place: 'Ariana',
      price: 20,
      imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200',
      description: 'Compétition basketball'
    }
  ]);

  // 2. Liste des favoris
  private _favorites = signal<number[]>([]);

  // 3. Exposer les Signals en lecture seule
  events = this._events.asReadonly();
  favorites = this._favorites.asReadonly();

  // 4. Compteurs automatiques
  eventCount = computed(() => this._events().length);

  favoriteCount = computed(() => this._favorites().length);

  freeEventCount = computed(() =>
    this._events().filter(event => event.price === 0).length
  );

  // 5. Rechercher un événement par ID
  getEventById(id: number): Event | undefined {
    return this._events().find(event => event.id === id);
  }

  // 6. Ajouter un événement
  addEvent(event: Omit<Event, 'id'>): void {

    const newId = Math.max(
      0,
      ...this._events().map(e => e.id)
    ) + 1;

    const newEvent: Event = {
      ...event,
      id: newId
    };

    this._events.update(list => [...list, newEvent]);
  }

  // 7. Supprimer un événement
  deleteEvent(id: number): void {

    this._events.update(list =>
      list.filter(event => event.id !== id)
    );

    // Supprimer aussi des favoris
    this._favorites.update(list =>
      list.filter(fav => fav !== id)
    );
  }

  // 8. Ajouter ou retirer un favori
  toggleFavorite(id: number): void {

    if (this._favorites().includes(id)) {

      this._favorites.update(list =>
        list.filter(fav => fav !== id)
      );

    } else {

      this._favorites.update(list => [...list, id]);

    }
  }

}
