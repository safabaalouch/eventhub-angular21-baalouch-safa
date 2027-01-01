
import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';

import { toSignal } from '@angular/core/rxjs-interop';
import { EventService } from '../../services/event.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './event-form.html',
  styleUrl: './event-form.css',
})
export class EventForm {

  eventForm = new FormGroup({

    title: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(50)
      ]
    }),

    category: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    date: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    place: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3)
      ]
    }),

    price: new FormControl(0, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.min(0)
      ]
    }),

    imageUrl: new FormControl('', {
      nonNullable: true
    }),

    description: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(20)
      ]
    })

  });

  // Observable vers Signal
  formValue = toSignal(this.eventForm.valueChanges, {
    initialValue: this.eventForm.value
  });

  formStatus = toSignal(this.eventForm.statusChanges, {
    initialValue: this.eventForm.status
  });

  constructor(
    private eventService: EventService,
    private router: Router
  ) {}

  addEvent() {

    if (this.eventForm.invalid) {
      return;
    }

    const event = this.eventForm.getRawValue();

    this.eventService.addEvent(event);

    this.eventForm.reset();

    this.router.navigate(['/events']);
  }

}
