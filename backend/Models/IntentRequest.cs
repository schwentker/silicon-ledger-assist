namespace SiliconLedgerAssist.Models
{
    /// <summary>
    /// Represents a request to the intent analysis endpoint.
    /// </summary>
    public class IntentRequest
    {
        public string Message { get; set; } = string.Empty;
    }
}