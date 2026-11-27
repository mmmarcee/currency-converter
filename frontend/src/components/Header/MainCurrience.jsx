import {currencies} from "../Arrays"
import { useState , useRef, useEffect } from "react"

const MainCurrience = () => {


 const [isOpen, setIsOpen] = useState(false)
  const [currency, setCurrency] = useState(() => {
      const saved = localStorage.getItem("mainCurrency")
    return currencies.some((c) => c.code === saved) ? saved : "USD";
  });
 const mainCurrency = currencies.find((item) => item.code === currency);

  const save = (u) => {
    localStorage.setItem("mainCurrency" , u)
  }



 const rowRef = useRef(null);

    useEffect(() => {
  const handler = (e) => {
    if(rowRef.current && !rowRef.current.contains(e.target)){
      setIsOpen(false)
    }
  }
  
  document.addEventListener('mousedown', handler)

  return () => document.removeEventListener('mousedown', handler)
}, []
)

 
 return(
    <div className="main-currency-picker" ref={rowRef}>
      <button
        type="button"
        className="main-currency-button"
        aria-label="Main currency: USD"
        aria-expanded={isOpen}
        aria-controls="main-currency-list"
        onClick={() => setIsOpen(!isOpen)}
      >
          <img className="main-currency-flag" src={mainCurrency.img} alt="" />
          <span className="main-currency-text">
            <span className="main-currency-label">Main currency</span>
            <span className="main-currency-code">{currency}</span>
          </span>
          <span className="main-currency-chevron" aria-hidden="true">⌄</span>
      </button>
      {isOpen && (
        <ul className="main-currency-list" id="main-currency-list" aria-label="Available currencies">
          {currencies.map((item) => (
            <li className="main-currency-option" key={item.code} onClick={ () => {setCurrency(item.code) , setIsOpen(false), save(item.code)}}>
              <img src={item.img} alt="" />
              <span>{item.code}</span>
              <span className="main-currency-option-symbol">{item.symbol}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
 )
}


export default MainCurrience