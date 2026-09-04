import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface InvitationConfirmationPayload {
  code: string;
}

@Injectable({
  providedIn: 'root',
})
export class InvitationConfirmationService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = 'https://jsonplaceholder.typicode.com/posts';

  submitCode(payload: InvitationConfirmationPayload): Observable<unknown> {
    return this.http.post(this.endpoint, payload);
  }
}