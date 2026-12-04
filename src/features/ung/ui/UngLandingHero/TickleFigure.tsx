"use client";

import { useState } from "react";
import { FigureRider } from "./FigureRider";
import styles from "./UngLandingHero.module.css";

// Rent dekorativt påskeegg for mus og berøring; skal ikke være en knapp som skjermlesere finner.
export function TickleFigure() {
    const [laughing, setLaughing] = useState(false);

    return (
        <div
            className={styles.tickle}
            data-laughing={laughing || undefined}
            onPointerDown={() => {
                if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
                    setLaughing(true);
                }
            }}
            onAnimationEnd={(event) => {
                if (event.target === event.currentTarget) {
                    setLaughing(false);
                }
            }}
        >
            <FigureRider />
            <span className={styles.giggle}>hihi</span>
            <span className={styles.giggle}>haha</span>
        </div>
    );
}
