using Microsoft.AspNetCore.Mvc;
using SiliconLedgerAssist.Models;
using SiliconLedgerAssist.Services;

namespace SiliconLedgerAssist.Controllers
{
    /// <summary>
    /// Handles requests to classify user input and determine the
    /// appropriate response and workflow.  This controller calls into
    /// the OpenAIService to perform semantic analysis.
    /// </summary>
    [ApiController]
    [Route("api/intent")]
    public class IntentController : ControllerBase
    {
        private readonly OpenAIService _openAI;

        public IntentController(OpenAIService openAI)
        {
            _openAI = openAI;
        }

        /// <summary>
        /// Analyse the user's message and return an intent result.
        /// </summary>
        /// <param name="request">The incoming request containing the message.</param>
        /// <returns>A classification and grounded response.</returns>
        [HttpPost("analyze")]
        public async Task<ActionResult<IntentResult>> Analyze([FromBody] IntentRequest request)
        {
            var result = await _openAI.AnalyzeIntentAsync(request.Message);
            return Ok(result);
        }
    }
}