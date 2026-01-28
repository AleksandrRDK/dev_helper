import { useState } from 'react';

import BackButton from '@/components/BackButton/BackButton';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import '../FrontendPages.scss';
import Jest from './Components/Jest';
import ReactTestingLibrary from './Components/ReactTestingLibrary';
import '../FrontendPages.scss';

export default function TestingPage() {
    const [lang, setLang] = useState('jest');

    const componentsMap = {
        jest: Jest,
        rtl: ReactTestingLibrary,
    };

    const scrollToId = (e, id) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };
    const ActiveComponent = componentsMap[lang];

    return (
        <div className="container lang">
            <BackButton />
            <div className="lang__switch">
                {Object.entries(componentsMap).map(([key]) => (
                    <div
                        key={key}
                        className={`lang__switch-item ${
                            lang === key ? 'lang__active' : ''
                        }`}
                        onClick={() => setLang(key)}
                    >
                        {key === 'jest'
                            ? 'Jest'
                            : key === 'rtl'
                            ? 'React Testing Library'
                            : key}
                    </div>
                ))}
            </div>
            <ActiveComponent scrollToId={scrollToId} />
            <ScrollToTop />
        </div>
    );
}
