import { Component, signal, computed } from '@angular/core';
import { EventCard } from '../../components/event-card/event-card';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventList {

  // liste des événements
  events = signal<Event[]>([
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

  // signal des favoris
  favorites = signal<number[]>([]);

  // catégorie sélectionnée
  selectedCategory = signal<string>('Tous');

  // calcul automatique du nombre de favoris
  favoriteCount = computed(() => this.favorites().length);

  // filtre des événements
  filteredEvents = computed(() => {

    if (this.selectedCategory() === 'Tous') {
      return this.events();
    }

    return this.events().filter(
      e => e.category === this.selectedCategory()
    );

  });

  // modifier les favoris
  toggleFavorite(id: number) {

    if (this.favorites().includes(id)) {

      this.favorites.update(
        list => list.filter(fav => fav !== id)
      );

    } else {

      this.favorites.update(
        list => [...list, id]
      );

    }

  }

  // changer la catégorie
  changeCategory(category: string) {
    this.selectedCategory.set(category);
  }

}