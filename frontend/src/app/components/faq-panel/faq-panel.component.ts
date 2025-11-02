import { Component, Input } from '@angular/core';
import { FaqResult } from '../../models/faq-result.model';

/**
 * FAQ panel displays a list of frequently asked questions in a
 * collapsible accordion.  The parent component supplies the array of
 * results via the `faqs` input.  This component does not perform any
 * data fetching by itself; instead it focuses purely on presentation.
 */
@Component({
  selector: 'app-faq-panel',
  templateUrl: './faq-panel.component.html',
  styleUrls: ['./faq-panel.component.css']
})
export class FaqPanelComponent {
  /**
   * Array of FAQ results to display.  Each entry contains a question
   * and answer taken from the help center.  The parent should update
   * this array when new suggestions are available.
   */
  @Input() faqs: FaqResult[] = [];
}