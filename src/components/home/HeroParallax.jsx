// src/components/home/HeroParallax.jsx
import { useParallax } from '../../hooks/useParallax';

export default function HeroParallax() {
    const layer1 = useParallax(0.1);
    const layer2 = useParallax(0.3);

    return (
        <section className="relative h-96 md:h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-900 text-white flex items-center justify-center">
            <div ref={layer1} className="absolute inset-0 z-10 flex items-center justify-center">
                <h1 className="text-4xl md:text-7xl font-bold tracking-tight text-center">TaskFlow</h1>
            </div>
            <div ref={layer2} className="absolute inset-0 bg-black/20"></div>
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-pulse">
                <p className="text-lg">Gulir ke bawah untuk mulai</p>
            </div>
        </section>
    );
}