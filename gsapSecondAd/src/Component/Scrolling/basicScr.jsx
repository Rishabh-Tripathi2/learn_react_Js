import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useRef } from 'react'

export default function BaiScrolling() {
    const ref=useRef(null);
    gsap.registerPlugin(ScrollTrigger)
    useGSAP(()=>{
        gsap.to('#a3',{
            scrollTrigger:{
                trigger:'#a3',
                start:'top center',
                end:'bottom 100px',
                scrub:'true',
                markers:'true',

            },
            duration:3,
            color:'pink',
            backgroundColor:'pink',
            rotate:'360px',
            x:200,
            y:100
        })
    },ref.current)

    return (
        <div ref={ref} >
            <div className='Page1' style={{
                backgroundColor: 'yellow',
                width: '100vw',
                height: '100vh',
                display:'flex',
                justifyContent:'center',
                alignContent:'center',
                textAlign:'center'
            }} >
                <h1 id='a1' style={{
                    width:'400px',
                    height:'400px',
                    border:'1px solid black',
                    backgroundColor:'gold',
                    
                    
                }} >
                    First Page
                </h1>
            </div>
            <div className='Page2' style={{
                backgroundColor: 'blue',
                width: '100vw',
                height: '100vh',
                display:'flex',
                justifyContent:'center',
                alignContent:'center',
                textAlign:'center'
            }} >
                <h1  id='a2'style={{
                    width:'400px',
                    height:'400px',
                    border:'1px solid black',
                    backgroundColor:'white',
                    
                    
                }}  >Second Page</h1>
            </div>
            <div className='Page3' style={{
                backgroundColor: 'wheat',
                width: '100vw',
                height: '100vh',
                display:'flex',
                justifyContent:'center',
                alignContent:'center',
                textAlign:'center'
            }}>
                <h3 id='a3' style={{
                    width:'200px',
                    height:'200px',
                    border:'1px solid black',
                    backgroundColor:'yellow',
                    textAlign:'center'
                    
                }} >Third Page</h3>
            </div>
             <div className='Page4' style={{
                backgroundColor: 'yellow',
                width: '100vw',
                height: '100vh',
                display:'flex',
                justifyContent:'center',
                alignContent:'center',
                textAlign:'center'
            }} >
                <h1 id='a4' style={{
                    width:'400px',
                    height:'400px',
                    border:'1px solid black',
                    backgroundColor:'gold',
                    
                    
                }} >
                    First Page
                </h1>
            </div>
             <div className='Page5' style={{
                backgroundColor: 'yellow',
                width: '100vw',
                height: '100vh',
                display:'flex',
                justifyContent:'center',
                alignContent:'center',
                textAlign:'center'
            }} >
                <h1 id='a5' style={{
                    width:'400px',
                    height:'400px',
                    border:'1px solid black',
                    backgroundColor:'gold',
                    
                    
                }} >
                    fivid Page
                </h1>
            </div>
        </div>
    )
}
