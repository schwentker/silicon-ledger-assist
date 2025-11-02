import { Component } from '@angular/core';

/**
 * Root component for the Silicon Ledger Assist Angular application.  It acts
 * primarily as a container for the chat, FAQ panel and escalation form
 * components.  The heavy lifting of conversational logic is off‑loaded to
 * dedicated services so that this file remains intentionally minimal.
 */
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
