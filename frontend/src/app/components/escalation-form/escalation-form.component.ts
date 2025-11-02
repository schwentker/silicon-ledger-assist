import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-escalation-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './escalation-form.component.html',
  styleUrls: ['./escalation-form.component.css']
})
export class EscalationFormComponent {
  @Input() show = false;
  reason = '';

  constructor(private apiService: ApiService) {}

  submit(): void {
    const body = { reason: this.reason };
    this.apiService.escalate(body).subscribe({
      next: () => {
        this.reason = '';
        this.show = false;
      },
      error: () => {}
    });
  }
}