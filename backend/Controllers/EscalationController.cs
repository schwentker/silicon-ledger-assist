using Microsoft.AspNetCore.Mvc;
using SiliconLedgerAssist.Models;
using SiliconLedgerAssist.Services;

namespace SiliconLedgerAssist.Controllers
{
    /// <summary>
    /// Accepts escalation requests from the client when the intent engine
    /// determines that a human representative should take over.  The
    /// controller delegates ticket creation to the TicketService.
    /// </summary>
    [ApiController]
    [Route("api/escalate")]
    public class EscalationController : ControllerBase
    {
        private readonly TicketService _ticketService;

        public EscalationController(TicketService ticketService)
        {
            _ticketService = ticketService;
        }

        /// <summary>
        /// Create a support ticket from an escalation request.
        /// </summary>
        /// <param name="request">The escalation details supplied by the client.</param>
        /// <returns>Confirmation of ticket creation.</returns>
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] EscalationRequest request)
        {
            await _ticketService.CreateTicketAsync(request);
            return Ok(new { message = "Escalation received" });
        }
    }
}