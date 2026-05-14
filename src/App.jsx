import currency_video from './assets/currency_video.mp4'
import Inputbox from './components/Inputbox'
import { useState } from 'react'
import useCurrency from './hooks/useCurrency'
import './App.css'

function App() {
   
  const [amount,setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [isSwapping, setIsSwapping] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const currencyInfo = useCurrency(from);
  const currencyOptions = Object.keys(currencyInfo);

  const convert = () => {
    setIsConverting(true);
    setConvertedAmount(amount * currencyInfo[to]);
    setTimeout(() => setIsConverting(false), 500);
  }

  const swap = () =>{
    setIsSwapping(true);
    setTimeout(() => {
      setFrom(to);
      setTo(from);
      setConvertedAmount(amount); 
      setAmount(convertedAmount);
      setIsSwapping(false);
    }, 300);
  }

  return (
    <>
   <h1>Currency convertor</h1>
   <video
    autoPlay
    loop
    muted
    playsInline
    className='background-video'
   >
      <source src={currency_video} type="video/mp4" />
      </video>
        
        <div className='grid'>
        <Inputbox id="From" amount={amount} onAmountChange={setAmount} selectCurrency={from} onCurrencyChange={setFrom} currencyOptions={currencyOptions}/>
        <button id='swap' className={isSwapping ? 'swapping' : ''} onClick={swap}>Swap</button>
        <Inputbox id="TO" amount={convertedAmount} selectCurrency={to} onCurrencyChange={setTo} currencyOptions={currencyOptions} amountDisable={true}/>
        <button id='convert' className={isConverting ? 'converting' : ''} onClick={convert}>Convert {from.toUpperCase()} to {to.toUpperCase()}</button>
        </div>
    

    </>
  )
}

export default App
