using Microsoft.Extensions.Logging;
using SiliconLedgerAssist.Models;

namespace SiliconLedgerAssist.Services
{
    /// <summary>
    /// Stub implementation of an LLM service.  In a real deployment this
    /// class would call into Azure OpenAI (or another provider) to
    /// perform semantic intent recognition and generate grounded
    /// responses.  For this prototype we perform a simple keyword
    /// analysis to classify the type and topic.
    /// </summary>
    public class OpenAIService
    {
        private readonly ILogger<OpenAIService> _logger;

        public OpenAIService(ILogger<OpenAIService> logger)
        {
            _logger = logger;
        }

        /// <summary>
        /// Analyse a user message and return an intent result.  A real
        /// implementation would call the Azure OpenAI API and supply a
        /// prompt.  This stub uses basic heuristics to classify
        /// messages.
        /// </summary>
        public Task<IntentResult> AnalyzeIntentAsync(string message)
        {
            // Basic keyword analysis for demonstration purposes.
            var lower = message.ToLowerInvariant();
            var result = new IntentResult
            {
                Type = DetermineType(lower),
                Topic = DetermineTopic(lower),
                Reply = GenerateReply(lower)
            };
            return Task.FromResult(result);
        }

        private string DetermineType(string message)
        {
            if (message.Contains("reset") || message.Contains("password"))
                return "Action";
            if (message.Contains("fraud") || message.Contains("stolen"))
                return "Escalate";
            return "Info";
        }

        private string DetermineTopic(string message)
        {
            if (message.Contains("password")) return "Password Reset";
            if (message.Contains("fraud")) return "Fraud Report";
            if (message.Contains("business")) return "Business Account";
            return "General";
        }

        private string GenerateReply(string message)
        {
            // Provide a simple canned response based on detected type.
            if (message.Contains("password"))
            {
                return "It looks like you need help resetting your password. I can guide you through the process.";
            }
            if (message.Contains("fraud"))
            {
                return "I'm sorry to hear about the fraudulent activity. Let's capture some details so our team can assist.";
            }
            return "I'm here to help with your question. Let me look into that for you.";
        }
    }
}