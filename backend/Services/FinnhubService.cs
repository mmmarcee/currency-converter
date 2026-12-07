using System.Text.Json;
using CurrencyConverter.Models;

namespace CurrencyConverter.Services;

public class FinnhubService
{
    private readonly HttpClient _httpClient;
    private readonly string _apiKey;

    public FinnhubService(HttpClient httpClient, IConfiguration configuration)
    {
        _httpClient = httpClient;
        _apiKey = configuration["Finnhub:ApiKey"]!;
        _httpClient.DefaultRequestHeaders.UserAgent.ParseAdd("CurrencyConverterApp/1.0");
    }

    
    public async Task<StockQuote> GetQuoteAsync(string symbol)
    {
        string url = $"https://finnhub.io/api/v1/quote?symbol={symbol.ToUpper()}&token={_apiKey}";
        string json = await _httpClient.GetStringAsync(url);

        using var doc = JsonDocument.Parse(json);

       
        if (doc.RootElement.GetProperty("c").GetDecimal() == 0)
        {
            throw new ArgumentException($"Акция с тикером '{symbol}' не найдена.");
        }

        return new StockQuote
        {
            CurrentPrice = doc.RootElement.GetProperty("c").GetDecimal(),
            Change = doc.RootElement.GetProperty("d").GetDecimal(),
            PercentChange = doc.RootElement.GetProperty("dp").GetDecimal(),
            High = doc.RootElement.GetProperty("h").GetDecimal(),
            Low = doc.RootElement.GetProperty("l").GetDecimal(),
            Open = doc.RootElement.GetProperty("o").GetDecimal(),
            PreviousClose = doc.RootElement.GetProperty("pc").GetDecimal()
        };
    }
    public async Task<CompanyProfile> GetCompanyProfileAsync(string symbol)
    {
        string url = $"https://finnhub.io/api/v1/stock/profile2?symbol={symbol.ToUpper()}&token={_apiKey}";
        string json = await _httpClient.GetStringAsync(url);

        using var doc = JsonDocument.Parse(json);

        if (!doc.RootElement.TryGetProperty("marketCapitalization", out var marketCapElement))
        {
            throw new ArgumentException($"Не удалось получить данные о капитализации для {symbol}");
        }

        return new CompanyProfile
        {
            Name = doc.RootElement.GetProperty("name").GetString() ?? symbol,
            MarketCapitalization = (long)Math.Round(marketCapElement.GetDecimal(), 0),
            Industry = doc.RootElement.TryGetProperty("finnhubIndustry", out var industry) ? industry.GetString() ?? "" : ""
        };
    }
}