import gsap from 'gsap'
import React, { useEffect } from 'react'

export default function UtilsDistribute() {
    useEffect(() => {
        gsap.to("h1", {
            y:120,
            backgroundColor:gsap.utils.wrap(['red','blue','green','gold','navy','pink']),
            duration: 1,
            repeat:-1,
            yoyo:true
        });
    },[])
    return (
        <div id='box' style={{
            display:'flex',
            justifyContent:'center',
            alignItems:'center',
            gap:10
        }} >
            <h1 style={{
            width: 100,
            height: 100,
            border: '1px solid red',
            backgroundColor: 'black',
            textAlign:'center'
        }} >07</h1>
            <h1 style={{
            width: 100,
            height: 100,
            border: '1px solid red',
            backgroundColor: 'black',
            textAlign:'center'
        }} >08</h1>
            <h1 style={{
            width: 100,
            height: 100,
            border: '1px solid red',
            backgroundColor: 'black',
            textAlign:'center'
        }} >09</h1>
            <h1 style={{
            width: 100,
            height: 100,
            border: '1px solid red',
            backgroundColor: 'black',
            textAlign:'center'
        }} >10</h1>
            <h1 style={{
            width: 100,
            height: 100,
            border: '1px solid red',
            backgroundColor: 'black',
            textAlign:'center'
        }} >11</h1>
            <h1 style={{
            width: 100,
            height: 100,
            border: '1px solid red',
            backgroundColor: 'black',
            textAlign:'center'
        }} >12</h1>
        </div>
    )
}
