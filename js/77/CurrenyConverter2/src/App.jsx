
import {useEffect, useState } from 'react'
import Conversion from './Conversion.jsx';
import NoConversion from './NoConversion.jsx';
import Header  from './Header';

export default function App() {
    const [currencies, setCurrencies] = useState();
    const [amount, setAmount] = useState(1);
    const [from, setFrom] = useState();
    const [to, setTo] = useState();
    const [rate, setRate] = useState(0);


    useEffect(() => {
        (async () => {
            try {
                const response = await fetch('https://api.frankfurter.dev/v1/currencies');

                if (!response.ok) {
                    throw new Error(`${response.status}-${response.statusText}`);
                }
                const currencies = await response.json();
                console.log(currencies);
                setCurrencies(currencies);

            } catch (e) {
                console.error(e);
            }
        })();
    }, []);

    const currencyOptions = currencies ? Object.entries(currencies).map(([k, v]) => <option value={k} key={k}>{k}-{v}</option>) : null;
    const doConversion = to && from && amount;
    useEffect(() => {
        if (!to || !from) {
            return;
        }
        (async () => {
            try {
                const response = await fetch(`https://api.frankfurter.dev/v2/rate/${from}/${to}`);

                if (!response.ok) {
                    throw new Error(`${response.status}-${response.statusText}`);
                }
                const rateData = await response.json();
                console.log(rateData);
                setRate(rateData.rate);

            } catch (e) {
                console.error(e);
            }
        })();
    },[to,from])
    return (
        <>
            <Header />
            <div>
            From:
            <select value={from} onChange={e => setFrom(e.target.value)} >
                <option hidden>Choose a Currency</option>
                {currencyOptions}
            </select>
           To:
            <select value={to} onChange={e => setTo(e.target.value)}>
                <option hidden>Choose a Currency</option>
                {currencyOptions}
            </select>
           Amount:
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)} />
                {doConversion ? <Conversion to={to} from={from} amount={amount} rate={rate} />:<NoConversion />}
            </div>
        </>
    )
}