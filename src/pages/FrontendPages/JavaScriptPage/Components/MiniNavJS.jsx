export default function MiniNavJS() {
    const scrollToId = (e, id) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const NAV_ITEMS = [
        { id: 'types', label: 'Types' },
        { id: 'variables', label: 'Variables' },
        { id: 'coercion', label: 'Type Coercion' },
        { id: 'equality', label: 'Equality' },
        { id: 'conditions', label: 'Conditions' },
        { id: 'loops', label: 'Loops' },
        { id: 'functions', label: 'Functions' },
        { id: 'scope', label: 'Scope' },
        { id: 'this', label: 'this' },
        { id: 'objects', label: 'Objects' },
        { id: 'arrays', label: 'Arrays' },
        { id: 'methods', label: 'Methods' },
        { id: 'map-set', label: 'Map / Set' },
        { id: 'weakmap-weakset', label: 'WeakMap / WeakSet' },
        { id: 'math', label: 'Math' },
        { id: 'json', label: 'JSON' },
        { id: 'deep-copy', label: 'Deep Copy' },
        { id: 'promises', label: 'Promises' },
        { id: 'prototype', label: 'Prototype' },
        { id: 'event-loop', label: 'Event Loop' },
        { id: 'memory-leaks', label: 'Memory Leaks' },
        { id: 'http-codes', label: 'HTTP Codes' },
        { id: 'web-storage', label: 'Web Storage' },
    ];
    return (
        <nav className="lang__mini-nav">
            {NAV_ITEMS.map((link, index) => (
                <div key={link.id}>
                    <button onClick={(e) => scrollToId(e, link.id)}>
                        {link.label}
                    </button>
                    {index < NAV_ITEMS.length - 1 && ' | '}
                </div>
            ))}
        </nav>
    );
}
