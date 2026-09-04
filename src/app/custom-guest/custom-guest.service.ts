import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface GuestConfirmationPayload {
  names: string[];
}

@Injectable({
  providedIn: 'root',
})
export class CustomGuestService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = 'https://jsonplaceholder.typicode.com/posts';

  submitGuestNames(payload: GuestConfirmationPayload): Observable<unknown> {
    return this.http.post(this.endpoint, payload);
  }
}