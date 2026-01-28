export default function MiniNavTS() {
    const scrollToId = (e, id) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };
    const TS_SECTIONS = [
        { id: 'why-ts', label: 'Зачем TypeScript' },
        { id: 'basic-types', label: 'Базовые типы' },
        { id: 'type-inference', label: 'Вывод типов' },
        { id: 'union-intersection', label: 'Union / Intersection' },
        { id: 'type-aliases', label: 'Type Alias' },
        { id: 'interfaces', label: 'Interfaces' },
        { id: 'enums', label: 'Enums' },
        { id: 'functions', label: 'Функции' },
        { id: 'objects', label: 'Объекты' },
        { id: 'arrays-tuples', label: 'Массивы / Tuple' },
        { id: 'literal-types', label: 'Literal Types' },
        { id: 'generics', label: 'Generics' },
        { id: 'utility-types', label: 'Utility Types' },
        { id: 'narrowing', label: 'Narrowing' },
        { id: 'type-guards', label: 'Type Guards' },
        { id: 'classes', label: 'Классы' },
        { id: 'readonly', label: 'Readonly' },
        { id: 'keyof', label: 'keyof' },
        { id: 'index-signature', label: 'Index Signature' },
        { id: 'mapped-types', label: 'Mapped Types' },
        { id: 'conditional-types', label: 'Conditional Types' },
        { id: 'modules', label: 'Модули' },
        { id: 'namespaces', label: 'Namespaces' },
        { id: 'declaration-files', label: 'Declaration Files (.d.ts)' },
        { id: 'tsconfig', label: 'tsconfig' },
        { id: 'react-with-ts', label: 'React + TS' },
        { id: 'common-mistakes', label: 'Ошибки' },
    ];

    return (
        <nav className="lang__mini-nav">
            {TS_SECTIONS.map((link, index) => (
                <div key={link.id}>
                    <button onClick={(e) => scrollToId(e, link.id)}>
                        {link.label}
                    </button>
                    {index < TS_SECTIONS.length - 1 && ' | '}
                </div>
            ))}
        </nav>
    );
}
