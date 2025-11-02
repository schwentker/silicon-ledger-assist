import { Component } from '@angular/core';
import { ChatComponent } from './components/chat/chat.component';
import { FaqPanelComponent } from './components/faq-panel/faq-panel.component';
import { EscalationFormComponent } from './components/escalation-form/escalation-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChatComponent, FaqPanelComponent, EscalationFormComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Silicon Ledger Assist';
}