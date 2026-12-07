using CurrencyConverter.Services;
using Microsoft.AspNetCore.Mvc;

namespace CurrencyConverter.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StocksController : ControllerBase
{
    private readonly FinnhubService _finnhubService;

    public StocksController(FinnhubService finnhubService)
    {
        _finnhubService = finnhubService;
    }

  
    [HttpGet("quote")]
    public async Task<IActionResult> GetQuote([FromQuery] string symbol)
    {
        try
        {
            var quote = await _finnhubService.GetQuoteAsync(symbol);
            return Ok(quote);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = "Ошибка сервера: " + ex.Message });
        }
    }
    [HttpGet("profile")]
    public async Task<IActionResult> GetProfile([FromQuery] string symbol)
    {
        try
        {
            var profile = await _finnhubService.GetCompanyProfileAsync(symbol);
            return Ok(profile);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }
}