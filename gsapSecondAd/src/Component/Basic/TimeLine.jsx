import gsap from 'gsap'
import React, { useEffect } from 'react'

export default function TimeLine() {
    let t1 = gsap.timeline();
    let t2 = gsap.timeline();
    let master = gsap.timeline({ defaults: { ease: "power2.out" } });
    useEffect(() => {
        t1.to("#box", {
            duration: 1,
            y: -200
        });
        t1.to("#box2", {
            duration: 1,
            y: -180
        },"+=1");
        t2.to("#box3", {
            duration: 1,
            y: -210
        });
        t2.to("#box4", {
            duration: 1,
            y: -220
        });
        master.add(t1).add(t2,"+=2.5")
    }, [master, t1, t2])
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 10
        }}>
            <div style={{
                width: 100,
                height: 100,
                border: '1px solid red'
            }} id='box' >
                box1
            </div>
            <div style={{
                width: 100,
                height: 100,
                border: '1px solid red'
            }} id='box2'>
                box2
            </div>
            <div style={{
                width: 100,
                height: 100,
                border: '1px solid red'
            }} id="box3">
                box3
            </div>
            <div style={{
                width: 100,
                height: 100,
                border: '1px solid red'
            }} id="box4">
                box4
            </div>
            <div style={{
                width: 100,
                height: 100,
                border: '1px solid red'
            }} id="box5">
                box5
            </div>
        </div>
    )
}
