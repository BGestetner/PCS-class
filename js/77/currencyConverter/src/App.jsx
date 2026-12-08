import { useState } from 'react'
 import { useEffect } from 'react';
import Header from './Header.jsx'
import Conversion from './Conversion.jsx';

import './App.css'

 function App() {
   const [currencies, setCurrencies] = useState();
   const [from, setFrom] = useState();
   const [to, setTo] = useState();
   const [rate, setRate] = useState();
   const [amount, setAmount] = useState();

   useEffect(() => {
     (async () => {
       try {
         const r = await fetch(`https://api.frankfurter.dev/v1/currencies`);

         const currencyList = await r.json();

         if (!r.ok) {
           throw new Error(`${r.status} - ${r.statusText} - ${currencies.message}`);
         }
         console.log(currencyList);
         setCurrencies(currencyList);
       } catch (e) {
         console.error('oops', e);
       }
       
     })();
   },[])

   const currencyOptions = currencies ? Object.entries(currencies).map(([k, v]) => <option value={k} key={k}>{k}-{v}</option>) : null;
   
   useEffect(() => {
     if (!to || !from || to === from){
       return;
     }

     console.log('converting');
     let rate;
     (async () => {
       try {
         const r = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`);
         rate = await r.json();
         if (!r.ok) {
           throw new Error(`${r.status} - ${r.statusText} - $`);
         }
         console.log(rate);
         rate = rate['rates'];
         rate = rate[{from}];
         setRate(rate);
         console.log('rate',rate);

       } catch (e) {
         console.error('oops', e);
       }

     })();

   }, [from, to]);
     
   
  
  return(
    <>
      <Header />
      <label>Amount</label>
      <input type="number" min='1' onChange={(e)=>{setAmount(e.target.value)}}></input>
      <label>From:</label>
      <select onChange={(e)=>setFrom(e.target.value)}>
      <option hidden>choose a currency</option>
        {currencyOptions}
      </select>
      <label>To:</label>
      <select onChange={(e) => setTo(e.target.value)} >
        <option hidden>choose a currency</option>
        {currencyOptions}
      </select>
      <br></br>
      <Conversion to={to} from={from} rate={rate} amount={amount}></Conversion>

    </>
  )
}

export default App
