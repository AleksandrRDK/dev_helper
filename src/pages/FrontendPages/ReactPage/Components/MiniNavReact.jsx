export default function MiniNavReact() {
    const scrollToId = (e, id) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const links = [
        { id: 'intro', label: 'Основы' },
        { id: 'jsx', label: 'JSX' },
        { id: 'components', label: 'Components' },
        { id: 'props', label: 'Props' },
        { id: 'state', label: 'State' },
        { id: 'events', label: 'Events' },
        { id: 'conditional', label: 'Conditional Render' },
        { id: 'lists', label: 'Lists & Keys' },
        { id: 'hooks', label: 'Hooks' },
        { id: 'useState', label: 'useState' },
        { id: 'useEffect', label: 'useEffect' },
        { id: 'useRef', label: 'useRef' },
        { id: 'useMemoCallback', label: 'useMemo / useCallback' },
        { id: 'context', label: 'Context' },
        { id: 'customHooks', label: 'Custom Hooks' },
        { id: 'forms', label: 'Forms' },
        { id: 'controlled-uncontrolled', label: 'Controlled / Uncontrolled' },
        { id: 'lifting-state', label: 'Lifting State' },
        { id: 'composition', label: 'Composition' },
        { id: 'memo', label: 'Memo' },
        { id: 'error-boundary', label: 'Error Boundary' },
        { id: 'strict-mode', label: 'Strict Mode' },
        { id: 'react-patterns', label: 'Patterns' },
        { id: 'common-mistakes', label: 'Mistakes' },
    ];

    return (
        <nav className="lang__mini-nav">
            {links.map((link, index) => (
                <div key={link.id}>
                    <button onClick={(e) => scrollToId(e, link.id)}>
                        {link.label}
                    </button>
                    {index < links.length - 1 && ' | '}
                </div>
            ))}
        </nav>
    );
}
