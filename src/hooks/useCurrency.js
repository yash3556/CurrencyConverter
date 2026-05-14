import {useState, useEffect} from 'react';
function useCurrency(currency){
    const [currencyData, setcurrencyData] = useState({});
    useEffect(() =>{
        fetch(`/api/v6/43b962faa6698ea3078951ab/latest/${currency}`)
        .then((res) => res.json())
        .then((res) => setcurrencyData(res.conversion_rates))}
        ,[currency])

        return currencyData;

}

export default useCurrency;