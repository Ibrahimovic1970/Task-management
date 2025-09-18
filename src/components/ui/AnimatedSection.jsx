import { animated, useSpring } from 'react-spring';

export default function AnimatedSection({ children }) {
    const props = useSpring({
        from: { opacity: 0, transform: 'translateY(20px)' },
        to: { opacity: 1, transform: 'translateY(0)' },
        config: { tension: 80, friction: 10 },
    });

    return <animated.div style={props}>{children}</animated.div>;
}