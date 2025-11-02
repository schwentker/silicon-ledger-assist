import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { IntentResult } from '../models/intent.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  analyzeIntent(message: string): Observable<IntentResult> {
    return this.http.post<IntentResult>(`${environment.apiUrl}/analyze`, { message });
  }

  escalate(body: any): Observable<any> {
    return this.http.post(`${environment.apiUrl}/escalate`, body);
  }
}