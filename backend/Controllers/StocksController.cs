using CurrencyConverter.Models;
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


 
    [HttpGet("info")]
    public async Task<IActionResult> GetStockInfo([FromQuery] string symbol)
    {
        try
        {
          
            var quoteTask = _finnhubService.GetQuoteAsync(symbol);
            var profileTask = _finnhubService.GetCompanyProfileAsync(symbol);

            await Task.WhenAll(quoteTask, profileTask);

            var result = new StockInfo
            {
                Quote = quoteTask.Result,
                Profile = profileTask.Result
            };

            return Ok(result);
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
}