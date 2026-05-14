import './Inputbox.css'

function Inputbox(
  {
    id,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false
  }
  
  ){



  return (
    <div className='grids'>
         <div className='inputBox'>
          
            <label id="lab" htmlFor={id} >{id}</label>
            <label id='lab1'>Currency Type</label>
            <br/>
            <br/>
            <input type='number' name={id} id="text" placeholder='0' value={amount} disabled={amountDisable} onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}           />
         
            
            <select name="currency" id="selectCurrency" value={selectCurrency}
            onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}>
              {currencyOptions.map((currency) => 
              (<option key={currency} value={currency}>{currency}</option>))}
            </select>
           
            
         </div>
    </div>
  )
}

export default Inputbox
