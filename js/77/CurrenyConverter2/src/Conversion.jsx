import React from 'react'
export default function Conversion({ to, from, amount, rate }) {
    return (
        <>
            <div> {amount} {from} =  {rate * amount} {to} </div>
            <div>Rate={rate}</div>
        </>
    )
}