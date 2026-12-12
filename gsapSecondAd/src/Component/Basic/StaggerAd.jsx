import gsap from 'gsap';
import React, { useEffect, useRef } from 'react'

export default function StaggerAd() {
    const refTxt = useRef();
    useEffect(() => {
        const elemet = refTxt.current;
        const splitedTxt = elemet.innerText.split("");
        const nthHalfLength = splitedTxt.length / 2;
        const cluster = splitedTxt.map((keys, idx) =>
            nthHalfLength > idx ? `<span id="a">${keys}</span>` : `<span id="b" >${keys}</span>`
        ).join("")
        elemet.innerHTML = cluster;

        let cfg = gsap.from("div #a", {
            opacity: 0,
            duration: 1,
            y: 50,
            stagger:{
                ease:0.2,
                amount:1,
                from:'start'

            }
        });
        let cfg1 = gsap.from("div #b", {
            opacity: 0,
            duration: 1,
            y: -50,
            stagger: -0.2
        });
        return () => {
            cfg.revert();
            cfg1.revert();
        }
    }, [refTxt])
    return (
        <div ref={refTxt} style={{
            fontSize: '40px',
            fontFamily: 'serif',
            width: '200px',
            height: 30,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden'
        }} >

            RISHABH

        </div>
    )
}
