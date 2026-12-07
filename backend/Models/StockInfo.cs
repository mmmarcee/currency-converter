namespace CurrencyConverter.Models;

public class StockInfo
{
    public StockQuote Quote { get; set; } = new();
    public CompanyProfile Profile { get; set; } = new();
}