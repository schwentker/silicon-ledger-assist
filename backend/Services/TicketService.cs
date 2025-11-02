using Microsoft.Extensions.Logging;
using SiliconLedgerAssist.Models;

namespace SiliconLedgerAssist.Services
{
    /// <summary>
    /// Stub implementation that would create a support ticket in Azure
    /// DevOps or Microsoft Teams.  In this prototype it simply logs
    /// the escalation request.  Replace this with calls to the Azure
    /// DevOps REST API or Graph API as needed.
    /// </summary>
    public class TicketService
    {
        private readonly ILogger<TicketService> _logger;

        public TicketService(ILogger<TicketService> logger)
        {
            _logger = logger;
        }

        public Task CreateTicketAsync(EscalationRequest request)
        {
            // In production, convert the request into a work item and
            // push it to Azure DevOps or create a card in Teams.
            _logger.LogInformation("Escalation received: {Reason}", request.Reason);
            return Task.CompletedTask;
        }
    }
}