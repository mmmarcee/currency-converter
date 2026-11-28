import './Converter.css'
import CurrencySelect from './CurrencySelect.jsx'
import {currencies , cryptoCurrencies} from '../Arrays.jsx'
import { useState, useEffect } from 'react';
import Sparkline from './Sparkline.jsx'
const allCurrencies = [...currencies, ...cryptoCurrencies];


const isCrypto = (curr) => cryptoCurrencies.some(c => c.code === curr.code);


const getConvertUrl = (from, to, amount) => {
  const fromIsCrypto = isCrypto(from);
  const toIsCrypto = isCrypto(to);


  if (fromIsCrypto || toIsCrypto) {
    const fromParam = fromIsCrypto ? from.apiName : from.code.toLowerCase();
    const toParam = toIsCrypto ? to.apiName : to.code.toLowerCase();
    return `http://localhost:5139/api/crypto/convert?from=${fromParam}&to=${toParam}&amount=${amount}`;
  }

  return `http://localhost:5139/api/currency/convert?from=${from.code}&to=${to.code}&amount=${amount}`;
};

const getCurrencyHistory = async (from, to, signal) => {
  const response = await fetch(
    `http://localhost:5139/api/currency/history?from=${from}&to=${to}&period=1w`,
    { signal }
  );
  if (!response.ok) throw new Error('Failed to load currency history');

  const history = await response.json();
  return history.map((item) => ({ date: item.date, value: Number(item.rate) }));
};

const getCryptoHistory = async (currency, signal) => {
  const response = await fetch(
    `http://localhost:5139/api/crypto/history?from=${currency.apiName}&to=usdt&period=1w`,
    { signal }
  );
  if (!response.ok) throw new Error('Failed to load crypto history');

  const history = await response.json();
  return history.map((item) => ({ date: item.date, value: Number(item.price) }));
};

const getValueForDate = (history, date) => {
  let value = history[0]?.value;

  history.forEach((item) => {
    if (item.date <= date) value = item.value;
  });

  return value;
};








const Converter = () => {
  
  const [from, setFrom] = useState(currencies[0])
const [to, setTo] = useState(() => {
  const saved = localStorage.getItem("mainCurrency");
  return allCurrencies.find((c) => c.code === saved) ?? currencies[0];
});;
  
  const [amount, setAmount] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [rate , setRate] = useState(null);
  const [filter, setFilter] = useState('All');
  const [sparklineData, setSparklineData] = useState([]);
  const sparklineUp = sparklineData.length > 1 && sparklineData[sparklineData.length - 1] >= sparklineData[0];
  const visibleCurrencies = filter === 'Fiat'
    ? currencies
    : filter === 'Crypto'
      ? cryptoCurrencies
      : allCurrencies;

  const changeFilter = (nextFilter) => {
    const nextCurrencies = nextFilter === 'Fiat'
      ? currencies
      : nextFilter === 'Crypto'
        ? cryptoCurrencies
        : allCurrencies;

    setFilter(nextFilter);
    setFrom((current) => nextCurrencies.find((item) => item.code === current.code) ?? nextCurrencies[0]);
    setTo((current) => nextCurrencies.find((item) => item.code === current.code) ?? nextCurrencies[1] ?? nextCurrencies[0]);
  };


  useEffect(() => {
    const controller = new AbortController();
    setSparklineData([]);

    const loadHistory = async () => {
      try {
        let values;
        const fromIsCrypto = isCrypto(from);
        const toIsCrypto = isCrypto(to);

        if (!fromIsCrypto && !toIsCrypto) {
          const history = await getCurrencyHistory(from.code, to.code, controller.signal);
          values = history.map((item) => item.value);
        } else if (fromIsCrypto && toIsCrypto) {
          if (from.code === 'USDT' && to.code === 'USDT') {
            values = [1, 1];
          } else if (from.code === 'USDT') {
            const history = await getCryptoHistory(to, controller.signal);
            values = history.map((item) => 1 / item.value);
          } else if (to.code === 'USDT') {
            const history = await getCryptoHistory(from, controller.signal);
            values = history.map((item) => item.value);
          } else {
            const [fromHistory, toHistory] = await Promise.all([
              getCryptoHistory(from, controller.signal),
              getCryptoHistory(to, controller.signal),
            ]);
            values = fromHistory.map((item) => {
              const toValue = getValueForDate(toHistory, item.date);
              return item.value / toValue;
            });
          }
        } else {
          const crypto = fromIsCrypto ? from : to;
          if (crypto.code === 'USDT') {
            const history = fromIsCrypto
              ? await getCurrencyHistory('USD', to.code, controller.signal)
              : await getCurrencyHistory(from.code, 'USD', controller.signal);
            values = history.map((item) => item.value);
          } else {
            const cryptoHistory = await getCryptoHistory(crypto, controller.signal);
            const currencyHistory = fromIsCrypto
              ? await getCurrencyHistory('USD', to.code, controller.signal)
              : await getCurrencyHistory(from.code, 'USD', controller.signal);

            values = cryptoHistory.map((item) => {
              const currencyRate = getValueForDate(currencyHistory, item.date);
              return fromIsCrypto
                ? item.value * currencyRate
                : currencyRate / item.value;
            });
          }
        }

        if (!controller.signal.aborted) {
          const validValues = values.filter((value) => Number.isFinite(value) && value > 0);
          setSparklineData(validValues);
        }
      } catch {
        if (!controller.signal.aborted) setSparklineData([]);
      }
    };

    loadHistory();
    return () => controller.abort();
  }, [from, to]);


  useEffect(() => {
  const loadRate = async () => {
    try {

      const url = getConvertUrl(from, to, 1);
      const res = await fetch(url);
      
      if (!res.ok) throw new Error('Error');
      const data = await res.json();
      
      setRate(data.result);
    } catch (err) {
      setRate(null);
    }
  };
  loadRate();
}, [from, to]);





 const swap = () => {
    setTo(from)
    setFrom(to)
  }

   
const convert = async () => {
 
  
    const trimmed = amount.trim()
    if (!trimmed){
        setError("Error")
        return
    }

    if (isNaN(trimmed)){
        setError("Error")
        return
    }

    if (Number(trimmed) <= 0) {
    setError('Error');
    return;
  }
  setLoading(true)
  setError(null)

   try {

    const url = getConvertUrl(from, to, trimmed);
    const res = await fetch(url);
    if (!res.ok) throw new Error('Server error');
    const data = await res.json();
    setResult(data.result);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
   useEffect(() => {
  if (amount && from.code && to.code) {
    convert();
  }
}, [from, to]);
 
    return(
        <div className="ConverterBody">
          <div className="ConverterHeader">
            <span className='ConverterTitle'>Converter</span>
            <div className="converter-filter" aria-label="Currency type filter">
              {['Fiat', 'Crypto', 'All'].map((option) => (
                <button
                  type="button"
                  key={option}
                  className={`converter-filter-button ${filter === option ? 'active' : ''}`}
                  aria-pressed={filter === option}
                  onClick={() => changeFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
            <div className='Converter'>
            <div className='input'>
                <h1 className='Inputs_h1'>QUANTITY</h1>
               
              <CurrencySelect
                currencies={visibleCurrencies}
                value={from}
                onChange={setFrom}
                amount={amount}
                onAmountChange={setAmount}
              />

            </div>
            <div className='swapDiv'>
              <div className='SwapDivider'></div>
        <span className='swapImg' onClick={swap}/>
         <div className='SwapDivider'></div>
            </div>

             <div className='output'>
                <h1 className='Inputs_h1' >RESULT</h1>
                <span></span>
                <CurrencySelect
                currencies={visibleCurrencies}
                value={to}
                onChange={setTo}
                amount={result != null ? Number(result).toLocaleString('ru-RU') : ''}
                readOnly
                />

            </div> 
<div className='button-div'><button className='convert-button' onClick={convert} disabled={loading}>
{loading ? 'Convertation...' : 'Convert'}
</button></div>
    
        <div className="exchange-rate">
          <div className="exchange-rate-info">
            <span>1 {from.code} =</span>
            <span className="exchange-rate-value">
              {rate ? `${rate} ${to.code}` : `? ${to.code}`}
            </span>
          </div>
          {sparklineData.length > 1 && <Sparkline data={sparklineData} up={sparklineUp} />}
        </div>

    </div>
  </div>
    )
}

export default Converter