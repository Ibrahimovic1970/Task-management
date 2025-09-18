// hooks/useParallax.js
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const useParallax = (speed = 0.5) => {
    const ref = useRef();

    useEffect(() => {
        const element = ref.current;
        const onScroll = () => {
            const scrollY = window.scrollY;
            element.style.transform = `translateY(${scrollY * speed}px)`;
        };
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, [speed]);

    return ref;
};