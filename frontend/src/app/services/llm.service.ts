import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { IntentResult } from '../models/intent.model';

/**
 * LlmService acts as a thin wrapper around the ApiService for
 * operations specifically related to large language model
 * interactions such as intent classification and conversation
 * summarisation.  Separating this service allows you to replace or
 * mock the underlying API without modifying components that depend
 * upon it.
 */
@Injectable({ providedIn: 'root' })
export class LlmService {
  constructor(private api: ApiService) {}

  /**
   * Analyse the user's message and return the intent result.
   */
  classify(message: string): Observable<IntentResult> {
    return this.api.analyzeIntent(message);
  }

  /**
   * Escalate a conversation by sending a summarisation request.
   * Accepts an arbitrary payload to allow different downstream
   * implementations.
   */
  summarise(conversation: any[]): Observable<any> {
    return this.api.escalate({ conversation });
  }
}