import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';

// Standalone components (imported, not declared)
import { AppComponent } from './app.component';
import { ChatComponent } from './components/chat/chat.component';
import { FaqPanelComponent } from './components/faq-panel/faq-panel.component';
import { EscalationFormComponent } from './components/escalation-form/escalation-form.component';

@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    MatExpansionModule,
    // Import standalone components here
    AppComponent,
    ChatComponent,
    FaqPanelComponent,
    EscalationFormComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}