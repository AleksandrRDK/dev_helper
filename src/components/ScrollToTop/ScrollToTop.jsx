import { useEffect, useState } from 'react';
import './ScrollToTop.scss';

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setIsVisible(window.scrollY > 300);
        };

        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <button
            className={`scroll-top ${isVisible ? 'scroll-top--visible' : ''}`}
            onClick={scrollToTop}
            aria-label="Наверх"
        >
            ↑
        </button>
    );
}
