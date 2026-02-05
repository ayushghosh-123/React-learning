"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const Leftcontener = () => {
    const ref = useRef(null);
    const [fontsLoaded, setFontsLoaded] = useState(false);

    // Wait until fonts are ready before animating
    useEffect(() => {
        if (document.fonts.status === "loaded") {
            setFontsLoaded(true);
        } else {
            document.fonts.ready.then(() => setFontsLoaded(true));
        }
    }, []);

    useGSAP(
        () => {
            if (!ref.current || !fontsLoaded) return;

            // Split text into characters
            const split = new SplitText(ref.current, {
                type: "chars",
                charsClass: "split-char",
            });

            gsap.fromTo(
                split.chars,
                {
                    opacity: 0,
                    y: 60,
                },
                {
                    opacity: 1,
                    y: 0,
                    stagger: 0.05,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: ref.current,
                        start: "top 90%",
                        once: true,
                    },
                }
            );

            return () => {
                split.revert();
            };
        },
        { dependencies: [fontsLoaded], scope: ref }
    );

    return (
        <div className="flex justify-center items-center min-h-screen">
            <h1
                ref={ref}
                className="text-3xl md:text-6xl font-extrabold text-gray-900 text-center leading-tight"
            >
                Digital Banking Platform for the{" "}
                <span
                    className="font-extrabold text-black"
                >
                    Future
                </span>
            </h1>
        </div>

    );
};

export default Leftcontener;
