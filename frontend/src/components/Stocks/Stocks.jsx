import './Stocks.css';
import loadingSvg from '../../assets/Crypto/loading.svg';
import { useState, useEffect } from 'react';
import monsterLogo from '../../assets/stocks/mnst (3).svg';
import appleLogo from '../../assets/stocks/aapl (3).svg';
import microsoftLogo from '../../assets/stocks/msft (3).svg';
import teslaLogo from '../../assets/stocks/tsla (3).svg';
import googleLogo from '../../assets/stocks/googl (3).svg';
import nvidiaLogo from '../../assets/stocks/nvda (3).svg';
import jpmorganLogo from '../../assets/stocks/jpm (3).svg';
import visaLogo from '../../assets/stocks/v (3).svg';
import mastercardLogo from '../../assets/stocks/ma (3).svg';
import unitedHealthLogo from '../../assets/stocks/unh (3).svg';
import homeDepotLogo from '../../assets/stocks/hd (3).svg';
import ciscoLogo from '../../assets/stocks/csco (2).svg';
import amazonLogo from '../../assets/stocks/amzn (3).svg';
import cocaColaLogo from '../../assets/stocks/ko.svg';
import pfizer from '../../assets/stocks/pfe.svg';
import pg from '../../assets/stocks/pg.svg'
import dis from '../../assets/stocks/dis.svg'
import bac from '../../assets/stocks/bac.svg'
import mrk from '../../assets/stocks/mrk.svg'
import adbe from '../../assets/stocks/adbe.svg'

const stockLogos = {
  MNST: monsterLogo,
  AAPL: appleLogo,
  MSFT: microsoftLogo,
  TSLA: teslaLogo,
  GOOGL: googleLogo,
  NVDA: nvidiaLogo,
  JPM: jpmorganLogo,
  V: visaLogo,
  MA: mastercardLogo,
  UNH: unitedHealthLogo,
  HD: homeDepotLogo,
  KO: cocaColaLogo,
  CSCO: ciscoLogo,
  AMZN: amazonLogo,
  PFE: pfizer,
  DIS: dis,
  PG: pg,
  BAC: bac,
  MRK: mrk,
  ADBE: adbe
};

function StocksPanel() {
  
  const symbols = ["AAPL", "MSFT", "TSLA", "GOOGL", "NVDA", "AMZN", "JPM", "V", "MA", "UNH", "HD", "PG", "DIS", "BAC", "KO", "PFE", "MRK", "CSCO", "ADBE", "MNST"];
  const[quotes, setQuotes] = useState([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(true);
  const [filter, setFilter] = useState('all');     
const [favorites, setFavorites] = useState(() => {
  try {
    const saved = localStorage.getItem('stockFavorites');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
});


useEffect(() => {
  try {
    localStorage.setItem('stockFavorites', JSON.stringify(favorites));
  } catch (e) {
    console.error('Failed to save favorites', e);
  }
}, [favorites]);


const toggleFavorite = (symbol) => {
  setFavorites(prev =>
    prev.includes(symbol)
      ? prev.filter(s => s !== symbol)
      : [...prev, symbol]
  );
};

  const names = {
    AAPL: "Apple Inc.",
    MSFT: "Microsoft Corporation",
    TSLA: "Tesla, Inc.",
    GOOGL: "Alphabet Inc.",
    NVDA: "NVIDIA Corporation",
    AMZN: "Amazon.com, Inc.",
    JPM: "JPMorgan Chase & Co.",
    V: "Visa Inc.",
    MA: "Mastercard Incorporated",
    UNH: "UnitedHealth Group Incorporated",
    HD: "The Home Depot, Inc.",
    PG: "The Procter & Gamble Company",
    DIS: "The Walt Disney Company",
    BAC: "Bank of America Corporation",
    KO: "The Coca-Cola Company",
    PFE: "Pfizer Inc.",
    MRK: "Merck & Co., Inc.",
    ADBE: "Adobe Inc.",
    CSCO: "Cisco Systems, Inc.",
    MNST: "Monster Beverage Corporation"
  }

  useEffect(() => {
     load();
    },[])



    async function load() {
      setLoading(true)
      setError(false)
      try{
        const data = await LoadStockData()
        setQuotes(data)
        if (data.length > 0 && data.every((q) => q.error)){
          setError(true)
        }
      }
      catch (err){
        console.error("loadError")
        setQuotes([])
        setError(true)

      }
      finally{
        setLoading(false)
      }
    }


 async function LoadStockData() {
  const data = await Promise.all(
    
    symbols.map(async s => {
      try {
      const url = `http://localhost:5139/api/stocks/info?symbol=${s}`
      const r = await fetch(url)
      if (!r.ok) throw new Error('Error fetching stock data');
      const q = await r.json();
  
        return {
          symbol: s,
          ...q.quote,                        
          name: q.profile?.name ?? s,          
          marketCap: q.profile?.marketCapitalization ?? null,
          industry: q.profile?.industry ?? null,
        };

    } 
    catch (error) {
      console.error(`Error fetching data for ${s}:`, error);
      return { symbol: s, error: true };
    }}

  ) 
) 
return data

}

const visibleQuotes = filter === 'favorites'
  ? quotes.filter(q => favorites.includes(q.symbol))
  : quotes

  return (
    <section className="stocks-panel">
      
      <div className="stocks-panel__head">
        <div className="stocks-chips" role="tablist" aria-label="Asset type">
     
          <button className="chip" role="tab" aria-selected="true">Stocks</button>
        </div>

        <div className="stocks-chips" aria-label="Sector filter">
          <button className={`chip ${filter === 'all' ? 'is-active' : ''}`}
  onClick={() => setFilter('all')}>All</button>
          <button   className={`chip ${filter === 'favorites' ? 'is-active' : ''}`}
  onClick={() => setFilter('favorites')}>Favorites</button>
        </div>
      </div>

 
      <div className="stocks-table-wrap">
        <table className="stocks-table">
          <thead>
            <tr>
              <th>Asset</th>
              <th className="num">Price</th>
              <th className="num">24h</th>
              <th className="num col-hide">Market cap</th>
              <th className="num col-hide">Industry</th>
              <th className="num" aria-label="Favorite"></th>
            </tr>
          </thead>

          <tbody className="stocks-table-body">
           
          {loading && (
            <tr>
              <td colSpan={6} className="Chart-loading-stock">
                <img src={loadingSvg} alt="loading..." className="Chart-loading-img" />
              </td>
            </tr>
          )}
            {!loading && error &&(
               <tr>
      <td colSpan={6} className="stocks-error-cell">
        <p className="stocks-error-text">
          Fetch request error | wait for a minute
        </p>
        <button className="retry-btn" onClick={load}>
          Try again
        </button>
      </td>
    </tr>
            )

            }

            {!loading && !error && visibleQuotes.length === 0 && filter === 'favorites' && (
  <tr>
    <td colSpan={6} className="stocks-error-cell">
      <p className="stocks-error-text">
        No favorites yet — click ☆ to add
      </p>
    </td>
  </tr>
)}

          {!loading && !error && visibleQuotes.map((q) => (
            <tr key={q.symbol}>
              <td>
                {stockLogos[q.symbol]
                  ? <img className="asset-logo" src={stockLogos[q.symbol]} alt="" />
                  : <span className="asset-dot" aria-hidden="true" />}
                <b className="asset-name">{names[q.symbol]}</b>
                <span className="asset-tag">{q.symbol}</span>
              </td>
                  {q.error ? (
      <td className="num" colSpan={4}>—</td>
    ) : (
                 
                    <>
              <td className="num">{q.currentPrice.toFixed(2)}</td>
              <td className="num change">{q.percentChange.toFixed(2)}%</td>
              <td className="num col-hide">{q.marketCap ? `$${(q.marketCap / 1000).toFixed(2)} B` : '—'}</td>
              <td className="num col-hide">{q.industry ? q.industry : '-'}</td>
              </>)}
              <td className="num">
                 <button
    className={`star ${favorites.includes(q.symbol) ? 'is-fav' : ''}`}
    aria-label="Add to favorites"
    aria-pressed={favorites.includes(q.symbol)}
    onClick={() => toggleFavorite(q.symbol)}
  >
    {favorites.includes(q.symbol) ? '★' : '☆'}
  </button>
              </td>
            </tr>
            ))}
          </tbody>
        </table>
      </div>


      <footer className="stocks-panel__foot">20 assets · Rate limit: 60 requests/min</footer>
    </section>
  );
}


export default StocksPanel;