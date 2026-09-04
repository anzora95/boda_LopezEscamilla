import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { InvitationConfirmationService } from './invitation-confirmation.service';

@Component({
  selector: 'app-invitation-landing',
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './invitation-landing.html',
  styleUrl: './invitation-landing.scss',
})
export class InvitationLanding {
  private readonly formBuilder = inject(FormBuilder);
  private readonly invitationConfirmationService = inject(InvitationConfirmationService);

  protected readonly confirmationForm = this.formBuilder.nonNullable.group({
    code: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9]+$/)]],
  });

  protected isSubmitting = false;
  protected submitMessage = '';
  protected submitError = '';

  protected submitConfirmation(): void {
    if (this.confirmationForm.invalid) {
      this.confirmationForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submitMessage = '';
    this.submitError = '';

    this.invitationConfirmationService.submitCode(this.confirmationForm.getRawValue()).subscribe({
      next: () => {
        this.submitMessage = 'Codigo enviado correctamente.';
        this.confirmationForm.reset({ code: '' });
        this.isSubmitting = false;
      },
      error: () => {
        this.submitError = 'No se pudo enviar el codigo. Intenta nuevamente.';
        this.isSubmitting = false;
      },
    });
  }

}
