import React from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function MatchMediaDemo() {

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // mobile screens
    mm.add("(max-width: 768px)", () => {
      gsap.to(".box", {
        x: 100,
        scale: 0.8,
        duration: 1.5
      });
    });

    // desktop screens
    mm.add("(min-width: 769px)", () => {
      gsap.to(".box", {
        x: 300,
        scale: 1.3,
        duration: 1.5
      });
    });

  });

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        className="box"
        style={{
          width: 100,
          height: 100,
          background: "tomato"
        }}
      />
    </div>
  );
}
