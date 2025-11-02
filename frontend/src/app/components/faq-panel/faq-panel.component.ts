import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';
import { FaqResult } from '../../models/faq-result.model';

@Component({
  selector: 'app-faq-panel',
  standalone: true,
  imports: [CommonModule, MatExpansionModule],
  templateUrl: './faq-panel.component.html',
  styleUrls: ['./faq-panel.component.css']
})
export class FaqPanelComponent {
  @Input() faqs: FaqResult[] = [];
}