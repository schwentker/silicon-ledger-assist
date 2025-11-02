using Microsoft.AspNetCore.Mvc;
using SiliconLedgerAssist.Models;
using SiliconLedgerAssist.Services;

namespace SiliconLedgerAssist.Controllers
{
    /// <summary>
    /// Exposes an endpoint for querying help centre articles.  This
    /// controller delegates the actual retrieval logic to the SearchService.
    /// </summary>
    [ApiController]
    [Route("api/faq")]
    public class FaqController : ControllerBase
    {
        private readonly SearchService _searchService;

        public FaqController(SearchService searchService)
        {
            _searchService = searchService;
        }

        /// <summary>
        /// Retrieve a list of FAQ entries relevant to the supplied query.
        /// </summary>
        /// <param name="query">Free text query from the user.</param>
        /// <returns>Collection of FAQ results.</returns>
        [HttpGet("query")]
        public async Task<ActionResult<IEnumerable<FaqResult>>> Query([FromQuery] string query)
        {
            var results = await _searchService.SearchFaqAsync(query);
            return Ok(results);
        }
    }
}