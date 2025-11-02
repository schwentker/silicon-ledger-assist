namespace SiliconLedgerAssist.Models
{
    /// <summary>
    /// Contains details about an escalation event from the client.  At
    /// minimum this includes a reason string.  Additional fields
    /// can be added to capture conversation history, sentiment or
    /// metadata about the user session.
    /// </summary>
    public class EscalationRequest
    {
        public string Reason { get; set; } = string.Empty;
        public string? Conversation { get; set; }
    }
}