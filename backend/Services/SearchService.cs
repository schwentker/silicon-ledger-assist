using SiliconLedgerAssist.Models;

namespace SiliconLedgerAssist.Services
{
    /// <summary>
    /// Stub implementation of a search service that would normally
    /// connect to Azure Cognitive Search.  For this prototype it
    /// returns a small set of hardcoded FAQ entries demonstrating
    /// typical help centre responses.
    /// </summary>
    public class SearchService
    {
        /// <summary>
        /// Simulate an asynchronous search operation.
        /// </summary>
        /// <param name="query">User's query string.</param>
        public Task<List<FaqResult>> SearchFaqAsync(string query)
        {
            // In production you would query your search index here.
            var results = new List<FaqResult>
            {
                new FaqResult
                {
                    Question = "How do I reset my password?",
                    Answer = "To reset your password, go to the login page and click 'Forgot Password'. Follow the prompts to receive a reset link."
                },
                new FaqResult
                {
                    Question = "What should I do if I suspect fraud?",
                    Answer = "If you suspect fraudulent activity on your account, please contact our fraud department immediately at 1-800-555-0199."
                }
            };
            return Task.FromResult(results);
        }
    }
}