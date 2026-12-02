using System;

namespace CurrencyConverter.Models;

public class StockQuote
{
    public decimal CurrentPrice { get; set; } 
    public decimal Change { get; set; } 
    public decimal PercentChange { get; set; } 
    public decimal High { get; set; } 
    public decimal Low { get; set; } 
    public decimal Open { get; set; } 
    public decimal PreviousClose { get; set; } 
}