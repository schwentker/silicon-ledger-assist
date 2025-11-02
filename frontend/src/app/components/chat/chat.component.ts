import { ApiService } from '../../services/api.service';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import type { IntentResult } from '../../models/intent.model.js';
@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
/**
 * ChatComponent implements a very basic chat interface.  Users can enter
 * natural language queries and the component will use the ApiService to
 * classify the intent and fetch a response.  Messages are stored in a
 * simple array for display in the template.  In a production system
 * you might use RxJS streams and a store for more predictable state
 * management.
 */

export class ChatComponent {
  /**
   * All messages exchanged during the current session.  Each entry
   * stores the text and the sender (user or bot) so the template can
   * apply appropriate styling.
   */
  messages: { text: string; from: 'user' | 'bot'; }[] = [];

  /**
   * Two‑way bound input for the chat text box.
   */
  userInput: string = '';

  constructor(private apiService: ApiService) {}

  /**
   * Called when the user clicks send or presses enter.  The user
   * message is appended to the message array and the ApiService is
   * invoked to classify the intent and generate a reply.  Errors are
   * handled gracefully and surfaced to the user.
   */
  sendMessage(): void {
    const trimmed = this.userInput.trim();
    if (!trimmed) {
      return;
    }
    this.messages.push({ text: trimmed, from: 'user' });
    this.userInput = '';
    this.apiService.analyzeIntent(trimmed).subscribe({
      next: (response: IntentResult) => {
        // Append the response from the backend to the chat history.
        this.messages.push({ text: response.reply, from: 'bot' });
      },
      error: () => {
        this.messages.push({ text: 'Sorry, something went wrong.', from: 'bot' });
      }
    });
  }
}