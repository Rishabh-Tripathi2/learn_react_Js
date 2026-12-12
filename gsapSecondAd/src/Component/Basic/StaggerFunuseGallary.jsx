import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function GridGallery() {
    const root = useRef(null);

    useLayoutEffect(() => {
        // const ctx = gsap.context(() => {
        //     const items = gsap.utils.toArray(".grid-item");
        //     console.log(items);
            
        //     // 👇 Animate with custom stagger (center-out wave)
        //     gsap.from(items, {
        //         opacity: 0,
        //         scale: 0.4,
        //         duration: 2,
        //         ease: "back.out(1.7)",
        //         stagger: (i, target, list) => {
        //           let middle = list.length / 2;
        //           return Math.abs(i - middle) * 1.1; // delay by distance from center
        //         }
        //         // stagger: {
        //         //     each: 1.1,
        //         //     from: 'random'
        //         // }
        //     });
        // }, root);

        // gsap.to("#box", {
        //     keyframes: [
        //         { x: 300, duration: 1 },
        //         { y: -100, duration: 1 },
        //         {
        //             rotation: 180, duration: 1,

        //         },

        //     ],
        //     yoyo: true,
        //     repeat: -1
        // });
        gsap.to("#dot", {
            keyframes: [
                { y: -60, duration: 0.4, ease: "power2.out" },
                { y: 0, duration: 0.4, ease: "bounce.out" }
            ],
            repeat: -1,
            yoyo: false,
            stagger: 0.2
        });
        // return () => ctx.revert(); // cleanup on unmount
    }, []);

    // Inline styles
    const containerStyle = {
        padding: "40px",
        fontFamily: "sans-serif"
    };

    const titleStyle = {
        fontSize: "24px",
        fontWeight: "bold",
        marginBottom: "20px"
    };

    const gridStyle = {
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px"
    };

    const itemStyle = {
        width: "120px",
        height: "120px",
        borderRadius: "16px",
        background: "linear-gradient(135deg, #ec4899, #8b5cf6)",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "20px",
        fontWeight: "bold",
        boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
        cursor: "pointer"
    };

    return (
        <>
            {/* <div ref={root} style={containerStyle}>
                <h1 style={titleStyle}>GSAP Grid Gallery</h1>
                <div style={gridStyle}>
                    {Array.from({ length: 12 }).map((_, i) => (
                        <div key={i} className="grid-item" style={itemStyle}>
                            {i + 1}
                        </div>
                    ))}
                </div>

            </div> */}
            <hr />
            {/* <div id="box" style={itemStyle}>
                keyframe
            </div> */}

            <div id="dot" style={{
                width: 10,
                height: 10,
                backgroundColor: 'wheat',
                borderRadius: '50%'
            }} >

            </div>
        </>
    );
}
