namespace SiliconLedgerAssist.Models
{
    /// <summary>
    /// Represents a single FAQ entry returned from the search service.
    /// </summary>
    public class FaqResult
    {
        public string Question { get; set; } = string.Empty;
        public string Answer { get; set; } = string.Empty;
    }
}