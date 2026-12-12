import React, { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PathJump from '../Svg/PathJump';
export default function AdScrolling() {
    gsap.registerPlugin(ScrollTrigger);
    useEffect(()=>{
        gsap.to("#page2 h1",{
            transform:"translateX(-80%)",
            duration:2,
            
            scrollTrigger:{
                trigger:'#page2',
                scroller:'body',
                markers:true,
                start:'top 0%',
                
                scrub:5,
                pin:true
            }
        })
    },[])
    return (
        <>
            <section id='page1' style={{
                width: "95vw",
                height: "100vh",
                backgroundColor: 'peru',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }} >
               
                
            </section>
            <section id='page2' style={{
                width: "95vw",
                height: "100vh",
                backgroundColor: 'lavender',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'start',
                justifyContent: 'center',
                
            }} >
              <h1 style={{
                fontSize:'300px',
                position:'relative',
                left:0,
                textWrap:'nowrap',
                // transform:"translate(41%)"
              }} >
                RISHABH TRIPATHI
              </h1>
            </section>
            <section id='page3' style={{
                width: "95vw",
                height: "100vh",
                backgroundColor: 'violet',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }} >
               {/* <PathJump/> */}
            </section>
        </>
    )
}
