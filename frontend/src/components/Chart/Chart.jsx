import './Chart.css';
import { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { allData } from './data.js';
import {currencies} from '../Arrays.jsx'
import loadingSvg from '../../assets/Crypto/loading.svg';

const Chart = ({ defaultCurrency = 'RUB'}) => {
    const [currency, setCurrency] = useState(allData[defaultCurrency] ? defaultCurrency : 'RUB');
    const [period, setPeriod] = useState('1W');

  const [chartData, setChartData] = useState([]);
  const [currentRate, setCurrentRate] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [isVisible, setIsVisible] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const containerRef = useRef(null);
    const timerRef = useRef(null);
    const placeholder = !isVisible && !loaded;

   
const saved = localStorage.getItem("mainCurrency") || 'USD';

    useEffect(() => {
      const controller = new AbortController();

      const loadCurrentRate = async () => {
        try {
          const response = await fetch(
            `http://localhost:5139/api/currency/convert?from=${currency}&to=${saved}&amount=1`,
            { signal: controller.signal }
          );
          if (!response.ok) throw new Error('Failed to load current rate');

          const data = await response.json();
          setCurrentRate(data.result);
        } catch {
          if (!controller.signal.aborted) setCurrentRate(null);
        }
      };

      loadCurrentRate();
      return () => controller.abort();
    }, [currency, saved]);

    useEffect(() => {
    if (!isVisible) return;

    const loadHistory = async () => {
      setLoading(true);
      setError(null); 

      try {
  

        const res = await fetch(
          `http://localhost:5139/api/currency/history?from=${currency}&to=${saved}&period=${period.toLowerCase()}`
        );
        if (!res.ok) throw new Error('Ошибка загрузки');

        const data = await res.json();

        
        const formatted = data.map(item => ({
          date: item.date, 
          value: item.rate 
        }));

        setChartData(formatted); 
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, [isVisible, currency, period]);




    useEffect(() => {
    const el = containerRef.current;
    if (!el) return;


    if (!('IntersectionObserver' in window)) {
        setIsVisible(true);
        return;
    }

    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect(); 
            }
        },
        { threshold: 0.3, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect(); 
}, []);

    return (



        <div className="Chart-container" ref={containerRef}>
            <div className="Chart-toolbar">
                <div className='Chart-title-div'>
                <h2 className="Chart-title"><img src={currencies.find((c) => c.code === currency)?.img} alt={currency}></img>{currency} / {saved}</h2>
            <p className="Chart-rate">
              1 {currency} = {currentRate == null
                ? '—'
                : Number(currentRate).toLocaleString('ru-RU', { maximumFractionDigits: 6 })} {saved}
            </p>
            </div>
                <div className="Chart-controls">
                    <div className="Chart-currencies">

                        
                {currencies.map((c) => (
                    <button
                    key={c.code}  
                    className={`Chart-currency-btn ${currency === c.code ? 'active' : ''}`}
                    onClick={() => setCurrency(c.code)}>
                    {c.code}
                </button>))}


                    </div>
                    <div className="Chart-periods">
                {['1W', '1M', '1Y', '10Y'].map((p) => (
                    <button
                        key={p}
                        className={`Chart-period-btn ${period === p ? 'active' : ''}`}
                        onClick={() => setPeriod(p)}
                    >
                        {p}
                    </button>
                ))}
                    </div>
                </div>
            </div>
            {placeholder ? (
    <div style={{ height: 300 }} />        
) : loading ? (<div className="Chart-loading"><img src={loadingSvg} alt="loading..." className="Chart-loading-img" /></div>
            ) : error ? (<div className="Chart-error" style={{ height: 300 }}>
        <p>{error}</p>
    </div>
            ) : (
                <ResponsiveContainer width="100%" height={280}>
    <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
    <defs>
      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%"   stopColor="var(--chartLineEffect)" stopOpacity={0.22} />
        <stop offset="100%" stopColor="var(--chartLineEffect)" stopOpacity={0} />
      </linearGradient>
    </defs>

    <CartesianGrid vertical={false} strokeDasharray="3 5" stroke="#333" />

    <XAxis
      dataKey="date"
      axisLine={false}
      tickLine={false}
      tickMargin={10}
      minTickGap={32}
      tick={{ fill: '#B0B0B0', fontSize: 12 }}
    />
    <YAxis
    hide domain={['auto', 'auto']}
      orientation="right"
      axisLine={false}
      tickLine={false}
      tickMargin={8}
      width={56}
      tick={{ fill: '#B0B0B0', fontSize: 12 }}
    />

    <Tooltip
      cursor={{ stroke: '#555', strokeDasharray: '3 5' }}
      formatter={(value) => [value.toFixed(currency === 'JPY' ? 4 : 5) + ' $', 'Rate']}
      labelFormatter={(label) => `Date: ${label}`}
      contentStyle={{
        background: 'var(--chartInfoBg)',
        border: '1px solid #444',
        borderRadius: 8,
        color: 'var(--fontColor)',
        fontVariantNumeric: 'tabular-nums',
      }}
    />

    <Area
      type="linear"
      dataKey="value"
    
      stroke="var(--chartLine)"
      strokeWidth={2.5}
      fill="url(#colorValue)"
      dot={false}
      activeDot={{ r: 4, fill: 'var(--chartLine)', stroke: '#272727', strokeWidth: 2 }}
      isAnimationActive={isVisible}
      animationDuration={1300}
      animationEasing="ease-out"
    />
  </AreaChart>
</ResponsiveContainer>)}
        </div>
    )
};

export default Chart; 
