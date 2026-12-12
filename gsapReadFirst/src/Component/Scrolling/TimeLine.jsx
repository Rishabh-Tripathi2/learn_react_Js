import gsap from 'gsap'
import React, { useEffect, useRef } from 'react'

export default function TimeLine() {
    const refBox1 = useRef();
    const refBox2 = useRef();
    const refBox3 = useRef();
    const t1=gsap.timeline();
    useEffect(() => {
            // gsap.to(refBox1.current, {
            //     x: 200,
            //     backgroundColor: 'gold',
            //     duration: 1,
            //     delay: 0.8,

            // })
            // gsap.to(refBox2.current, {
            //     x: 200,
            //     backgroundColor: 'green',
            //     duration: 0.8,
            //     delay: 1.8,
            // })

            // gsap.to(refBox3.current, {
            //     x: 200,
            //     backgroundColor: 'blue',
            //     duration: 0.8,
            //     delay: 2.6,

            // })
         t1.to(refBox1.current, {
            x: 200,
            backgroundColor: 'gold',
            duration: 1,
            delay: 0.8,

        })
        t1.to(refBox2.current, {
            x: 200,
            backgroundColor: 'green',
            duration: 2,
            
        })

        t1.to(refBox3.current, {
            x: 200,
            backgroundColor: 'blue',
            duration: 0.4,
           

        })
    }, [t1])
    return (
        <>
            <div style={{
                width: '100px',
                height: 80,
                backgroundColor: 'teal',
                borderRadius: '10px',
                margin: '10px'
            }}
                ref={refBox1}
            >
                first
            </div>
            <div ref={refBox2} style={{
                width: '100px',
                height: 90,
                backgroundColor: 'plum',
                borderRadius: '10px',
                margin: '10px'
            }}>Second</div>
            <div style={{
                width: '100px',
                height: 80,
                backgroundColor: 'hotpink',
                borderRadius: '10px',
                margin: '10px'
            }} ref={refBox3} >Third</div></>

    )
}
