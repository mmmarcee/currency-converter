using CurrencyConverter.Models;
using CurrencyConverter.Services;
using Microsoft.AspNetCore.Mvc;

namespace CurrencyConverter.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CryptoController : ControllerBase
{
    private readonly CryptoService _cryptoService;
    private readonly FrankfurterService _frankfurterService;

    public CryptoController(CryptoService cryptoService, FrankfurterService frankfurterService)
    {
        _cryptoService = cryptoService;
        _frankfurterService = frankfurterService;
    }

    [HttpGet("list")]
    public IActionResult GetAllCoins() => Ok(_cryptoService.GetAllCoins());

    [HttpGet("convert")]
    public async Task<IActionResult> Convert([FromQuery] string from, [FromQuery] string to, [FromQuery] decimal amount)
    {
        if (amount <= 0) return BadRequest(new { error = "Сумма должна быть больше нуля" });

        try
        {
          
            decimal priceInUsdt = await _cryptoService.GetCryptoPriceInUsdtAsync(from);
            decimal totalInUsdt = amount * priceInUsdt;

            if (to.ToUpper() != "USD" && to.ToUpper() != "USDT")
            {
                decimal finalRate = await _frankfurterService.ConvertAsync("USD", to, totalInUsdt);
                return Ok(new { from = from.ToLower(), to = to.ToLower(), amount, result = Math.Round(finalRate, 4) });
            }

            return Ok(new { from = from.ToLower(), to = to.ToLower(), amount, result = Math.Round(totalInUsdt, 4) });
        }
        catch (ArgumentException ex) { return BadRequest(new { error = ex.Message }); }
    }

    [HttpGet("history")]
    public async Task<IActionResult> GetHistory([FromQuery] string from, [FromQuery] string to, [FromQuery] string period = "1m")
    {
        try
        {
            var history = await _cryptoService.GetCryptoHistoryAsync(from, to, period);
            return Ok(history);
        }
        catch (Exception ex) { return BadRequest(new { error = ex.Message }); }
    }
}