
import './Converter.css'
import down from "../../assets/Converter/arrow.svg"
import { useState, useRef ,useEffect } from 'react';
import star from "../../assets/Converter/star.svg"



const CurrencySelect = ({
   readOnly = false,
    currencies,
     value,
     onChange, 
     amount,
    onAmountChange,
     ...rest }) => {

const FAVORITES_KEY = 'currency-favorites';

const [open , setOpen ] = useState(false)
const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return new Set(saved ? JSON.parse(saved) : []);
    } catch {
      return new Set();
    }
  });



const sortedCurrencies = [...currencies].sort((a, b) => {
  const aFav = favorites.has(a.code);
  const bFav = favorites.has(b.code);
  if (aFav === bFav) return 0;   // оба в одной группе — порядок не меняем
  return aFav ? -1 : 1;          // избранные — вперёд
});


useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
    } catch {
     
    }
  }, [favorites]);

const toggleFavorite = (event, code) => {
  event.stopPropagation();
  setFavorites((currentFavorites) => {
    const updatedFavorites = new Set(currentFavorites);
    if (updatedFavorites.has(code)) {
      updatedFavorites.delete(code);
    } else {
      updatedFavorites.add(code);
    }
    return updatedFavorites;
    
  });
};



    const rowRef = useRef(null);


useEffect(() => {
  const handler = (e) => {
    if(rowRef.current && !rowRef.current.contains(e.target)){
      setOpen(false)
    }
  }
  document.addEventListener('mousedown', handler)

  return () => document.removeEventListener('mousedown', handler)
}, []
) 


    return(
         <div className='currencyRow' ref={rowRef}><span className={`countrySpan ${open ? 'active' : ''}`} onClick={() => setOpen(!open)}><img src={value.img} alt="country" className='countryImage' draggable={false}/><span className='currencyName'>{value.code}</span><div className={`down-div ${open ? 'open' : ''}`} ><img src={down} alt='down' draggable={false} className='downImg'/></div></span> 
         <input type="text" className='Inputs' readOnly={readOnly} {...rest}  onChange={(e) => onAmountChange?.(e.target.value)} value={amount ?? ''} /> <span className={`currency-symbol ${open ? 'active' : ''}`}>{value.symbol}</span>  
        
         <ul className= {`currencyList ${open ? 'open' : ''}`}>
            {sortedCurrencies.map((u) => (
            <li key={u.code}
          className="currencyItem"
          onClick={() => {
             onChange(u); 
            setOpen(false);  
          }}>
              <img src={u.img} alt={u.code} className='countryImage' draggable={false}/>
              <span className='currencyName'>{u.code}</span>
              <button
                type="button"
                className={`favorite ${favorites.has(u.code) ? 'active' : ''}`}
                aria-label={`${favorites.has(u.code) ? 'Remove' : 'Add'} ${u.code} ${favorites.has(u.code) ? 'from' : 'to'} favorites`}
                aria-pressed={favorites.has(u.code)}
                onClick={(event) => toggleFavorite(event, u.code)}
              >
                <img src={star} alt="" />
              </button>
            </li>
          ))}
          </ul></div>
    )
}

export default CurrencySelect