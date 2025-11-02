import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IntentResult } from '../models/intent.model';
import { FaqResult } from '../models/faq-result.model';

/**
 * ApiService centralises all HTTP communication with the backend API.
 * Each method returns an Observable so that callers can easily
 * subscribe and manage asynchronous responses.  In production you
 * would likely implement error handling and interceptors here.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  /** Base URL for the API.  Relative URLs will be resolved against
   * the host that serves the Angular application.
   */
  private baseUrl = '/api';

  constructor(private http: HttpClient) {}

  /**
   * Submit a message to the intent controller for analysis.  The
   * response includes the detected intent type, topic and reply.
   */
  analyzeIntent(message: string): Observable<IntentResult> {
    return this.http.post<IntentResult>(`${this.baseUrl}/intent/analyze`, { message });
  }

  /**
   * Search the help center using the FAQ endpoint.  Returns a list of
   * suggested FAQ articles relevant to the user's query.
   */
  searchFaq(query: string): Observable<FaqResult[]> {
    const params = new HttpParams().set('query', query);
    return this.http.get<FaqResult[]>(`${this.baseUrl}/faq/query`, { params });
  }

  /**
   * Create a support ticket by posting the escalation payload to the
   * backend.  The body can include the reason and conversation history.
   */
  escalate(body: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/escalate`, body);
  }
}