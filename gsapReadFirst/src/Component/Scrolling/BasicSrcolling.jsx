import gsap from 'gsap'
import React, { useEffect } from 'react'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
export default function BasicSrcolling() {
    gsap.registerPlugin(ScrollTrigger)
    useEffect(()=>{
        gsap.from('#page1 div',{
            scale:0,
            duration:2,
            delay:1,
            rotate:360,
        })
        // gsap.from("#page2 h1",{
        //     opacity:0,
        //     x:60,
        //     duration:2,
        //     scrollTrigger:{
        //         trigger:'#page2 h1',
        //         scroller:'body',
        //         markers:true,
        //         start:'top 60%'
        //     }
        // })
        // gsap.from("#page2 h2",{
        //     opacity:0,
        //     x:-60,
        //     duration:2,
        //     scrollTrigger:{
        //         trigger:'#page2 h2',
        //         scroller:'body',
        //         markers:true,
        //         start:'top 60%'
        //     }
        // })
        gsap.from("#page3 div",{
            scale:0,
            duration:2,
            opacity:0,
            rotate:360, 
            scrollTrigger:{
                trigger:'#page3 div',
                scroller:'body',
                markers:true,
                start:'top 60%',
                end:'top 50%',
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
                display:'flex',
                alignItems:'center',
                justifyContent:'center'
            }} >
                <div style={{
                    width:'100px',
                    height:'100px',
                    backgroundColor:'blueviolet',
                    fontSize:'20px',
                    border:'2px solid red'
                }} >
                    
                </div>
            </section>
            <section id='page2' style={{
                width: "95vw",
                height: "100vh",
                backgroundColor: 'lavender',
                 display:'flex',
                 flexDirection:'column',
                alignItems:'center',
                justifyContent:'center',
            }} >
                <h1 style={{
                    color:'red'
                }}>Jay Shree Ram </h1>
                <h2 >Rishabh Tripathi</h2>
            </section>
            <section id='page3' style={{
                width: "95vw",
                height: "100vh",
                backgroundColor: 'violet',
                 display:'flex',
                alignItems:'center',
                justifyContent:'center'
            }} >
                <div style={{
                    width:'100px',
                    height:'100px',
                    backgroundColor:'gainsboro',
                    fontSize:'20px',
                    border:'2px solid green'
                }} >
                    
                </div>
            </section>
        </>
    )
}
