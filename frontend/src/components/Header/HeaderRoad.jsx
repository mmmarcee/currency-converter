import './Header.css';
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5139/api/stocks/info';
const SYMBOLS = [
  'AAPL', 'MSFT', 'TSLA', 'GOOGL', 'NVDA', 'AMZN', 'JPM', 'V', 'MA', 'UNH',
  'HD', 'PG', 'DIS', 'BAC', 'KO', 'PFE', 'MRK', 'CSCO', 'ADBE', 'MNST',
];
const COUNT = 5;         
const COPIES = 8;         
const REFRESH_MS = 60_000; 

function pickRandom(arr, count) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

async function loadStocks(symbols, signal) {
  const results = await Promise.all(
    symbols.map(async (symbol) => {
      try {
        const r = await fetch(`${API_URL}?symbol=${symbol}`, { signal });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const q = await r.json();

        return {
          symbol,
          name: q.profile?.name ?? symbol,
          price: q.quote?.currentPrice,
          percent: q.quote?.percentChange,
        };
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error(`Error fetching data for ${symbol}:`, err);
        }
        return null;
      }
    })
  );


  return results.filter((s) => s && s.price != null);
}

function formatPercent(p) {
  if (p == null) return '—';
  const sign = p > 0 ? '+' : '';
  return `${sign}${p.toFixed(2)}%`;
}

const StockGroup = ({ stocks }) => (
  <div className="stockDiv">
    {stocks.map((s) => (
      <span key={s.symbol} className="stockItem">
        <span className="stockName">{s.symbol}</span>
        <span className="stockPrice">{s.price.toFixed(2)}</span>
        <span className={`stockPercent ${s.percent >= 0 ? 'is-up' : 'is-down'}`}>
          {formatPercent(s.percent)}
        </span>
        <span className="Divider2" />
      </span>
    ))}
  </div>
);

const HeaderRoad = () => {

  const [symbols] = useState(() => pickRandom(SYMBOLS, COUNT));
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      const data = await loadStocks(symbols, controller.signal);

      if (!controller.signal.aborted && data.length > 0) setStocks(data);
    };

    load();
    const id = setInterval(load, REFRESH_MS);

    return () => {
      controller.abort();
      clearInterval(id);
    };
  }, [symbols]);


  if (stocks.length === 0) return <div className="Road" />;

  return (
    <div className="Road">
      <div className="stockTrack">
        {Array.from({ length: COPIES }, (_, i) => (
          <StockGroup key={i} stocks={stocks} />
        ))}
      </div>
    </div>
  );
};

export default HeaderRoad;