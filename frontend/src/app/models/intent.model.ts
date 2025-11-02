/**
 * Describes the result returned by the backend when analysing a user
 * message.  The `type` indicates whether the user needs information,
 * wants to perform a transaction, or requires escalation.  The
 * `reply` contains a bot response grounded in internal knowledge
 * sources.  Suggested FAQ results may be included to offer
 * additional guidance.
 */
export interface IntentResult {
  type: 'Info' | 'Action' | 'Escalate';
  topic: string;
  reply: string;
  suggestions?: { question: string; answer: string; }[];
}