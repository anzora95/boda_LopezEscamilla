import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { CustomGuestService } from './custom-guest.service';

@Component({
  selector: 'app-custom-guest',
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './custom-guest.html',
  styleUrl: './custom-guest.scss',
})
export class CustomGuest {
  private readonly formBuilder = inject(FormBuilder);
  private readonly customGuestService = inject(CustomGuestService);

  readonly maxAdditionalGuests = 4;

  readonly guestForm = this.formBuilder.nonNullable.group({
    fullName: ['', [Validators.required, Validators.maxLength(50)]],
    additionalNames: this.formBuilder.array<FormControl<string>>([]),
  });

  isSubmitting = false;
  submitMessage = '';
  submitError = '';

  //opcion nombre y apellido o nombre completo 
  guestName: string = 'Jazir Escamilla';
  //350 carateres como maximo
  customMessage: string = 'Nos alegra que estés aquí, para nosotros es una alegria contar contigo para nuestra boda pero sabemos que no vendras solo y queremos darte algunos lugares para que nos puedas confirmar el nombre de la persona o las personas que vendra contigo queremos que sea una fiesta acompañada de nuestros mas cercanos amigos y familiares.';
  noPlusOneAlert: string = 'Recuerda que no se permiten acompañantes adicionales a estos y que debes confirmar ya que el lugar contara con una lista con nombre y apellido';

  get additionalNames(): FormArray<FormControl<string>> {
    return this.guestForm.controls.additionalNames;
  }

  get canAddAdditionalName(): boolean {
    return this.additionalNames.length < this.maxAdditionalGuests;
  }

  addAdditionalName(): void {
    if (!this.canAddAdditionalName) {
      return;
    }

    this.additionalNames.push(
      this.formBuilder.nonNullable.control('', [Validators.required, Validators.maxLength(50)]),
    );
  }

  removeAdditionalName(index: number): void {
    this.additionalNames.removeAt(index);
  }

  submitGuestForm(): void {
    if (this.guestForm.invalid) {
      this.guestForm.markAllAsTouched();
      return;
    }

    const names = [
      this.guestForm.controls.fullName.value.trim(),
      ...this.additionalNames.controls.map((control) => control.value.trim()),
    ].filter((name) => name.length > 0);

    this.isSubmitting = true;
    this.submitMessage = '';
    this.submitError = '';

    this.customGuestService.submitGuestNames({ names }).subscribe({
      next: () => {
        this.submitMessage = 'Nombres enviados correctamente.';
        this.isSubmitting = false;
      },
      error: () => {
        this.submitError = 'No se pudieron enviar los nombres. Intenta nuevamente.';
        this.isSubmitting = false;
      },
    });
  }
}
 