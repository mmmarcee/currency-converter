import './Stocks.css';
function StocksPanel() {
  return (
    <section className="stocks-panel">
      
      <div className="stocks-panel__head">
        <div className="stocks-chips" role="tablist" aria-label="Asset type">
          <button className="chip" role="tab" aria-selected="false">Currencies</button>
          <button className="chip" role="tab" aria-selected="false">Crypto</button>
          <button className="chip is-active" role="tab" aria-selected="true">Stocks</button>
        </div>

        <div className="stocks-chips" aria-label="Sector filter">
          <button className="chip is-active">All</button>
          <button className="chip">Tech</button>
          <button className="chip">Finance</button>
          <button className="chip">Energy</button>
          <button className="chip">Favorites</button>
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
              <th className="num col-hide">7 days</th>
              <th className="num" aria-label="Favorite"></th>
            </tr>
          </thead>

          <tbody>
   
            <tr>
              <td>
                <span className="asset-dot" />
                <b className="asset-name">{/* name */}</b>
                <span className="asset-tag">{/* ticker */}</span>
              </td>
              <td className="num">232$</td>
              <td className="num change">+1.24%</td>
              <td className="num col-hide">3,2 B</td>
              <td className="num col-hide"></td>
              <td className="num">
                <button className="star" aria-label="Add to favorites">☆</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>


      <footer className="stocks-panel__foot">999</footer>
    </section>
  );
}


export default StocksPanel;