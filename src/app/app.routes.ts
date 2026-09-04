import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./invitation-landing/invitation-landing').then(m => m.InvitationLanding)
    },
    {
        path: 'confirmation',
        loadComponent: () => import('./custom-guest/custom-guest').then(m => m.CustomGuest)
    }

];
