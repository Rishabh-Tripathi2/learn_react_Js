import React, { useEffect } from 'react'
import gsap from 'gsap';
export default function NavUsingTimeLine() {
    
    const t1=gsap.timeline();
    useEffect(()=>{
        t1.fromTo("h2",{
            y:-50,
            opacity:0,
            
        },{
            y:0,
            duration:2,
            opacity:1
        })
        t1.fromTo("h3",{
            y:-50,
            opacity:0,
        },{
            y:0,
            opacity:1,
            duration:1,
            stagger:.3
        })
    },[t1])
    console.log('lg---');
    
    return (

        <nav style={{
            width:'100%',
            display: 'flex', 
            alignItems: 'center',
            justifyContent: 'space-between',
            gap:20
        }} >
            <h2>TRYPMST</h2>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent:'space-evenly',
                gap: 6
            }} >
                <h3>Home</h3>
                <h3>About</h3>
                <h3>Course</h3>
                <h3>Blog</h3>
            </div>
        </nav>

    )
}
