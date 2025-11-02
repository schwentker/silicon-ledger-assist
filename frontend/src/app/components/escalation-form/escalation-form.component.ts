import { Component, Input } from '@angular/core';
import { ApiService } from '../../services/api.service';

/**
 * EscalationFormComponent presents a simple form allowing the user to
 * provide additional context when their issue needs to be handed
 * off to a human representative.  The form is displayed when the
 * `show` input is true.  On submission the ApiService is invoked
 * to create a support ticket.
 */
@Component({
  selector: 'app-escalation-form',
  templateUrl: './escalation-form.component.html',
  styleUrls: ['./escalation-form.component.css']
})
export class EscalationFormComponent {
  /**
   * Controls the visibility of the form.  The parent component can
   * toggle this flag when the intent engine recommends an escalation.
   */
  @Input() show: boolean = false;

  /**
   * User‑entered description of the issue.  Bound to the textarea in
   * the template.
   */
  reason: string = '';

  constructor(private apiService: ApiService) {}

  /**
   * Submit the escalation request to the backend.  After
   * successfully creating a ticket the form is reset and hidden.
   */
  submit(): void {
    const body = { reason: this.reason };
    this.apiService.escalate(body).subscribe({
      next: () => {
        this.reason = '';
        this.show = false;
      },
      error: () => {
        // swallow errors for this prototype.  In production you
        // would surface a notification to the user.
      }
    });
  }
}