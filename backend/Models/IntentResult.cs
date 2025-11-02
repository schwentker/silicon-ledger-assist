namespace SiliconLedgerAssist.Models
{
    /// <summary>
    /// Response returned from the intent analysis service.  Contains
    /// information about the type of request, its topic, and a reply
    /// that may be grounded in internal knowledge.  Suggestions can
    /// include a list of FAQ articles to present to the user.
    /// </summary>
    public class IntentResult
    {
        public string Type { get; set; } = string.Empty;
        public string Topic { get; set; } = string.Empty;
        public string Reply { get; set; } = string.Empty;
        public List<FaqResult>? Suggestions { get; set; }
    }
}