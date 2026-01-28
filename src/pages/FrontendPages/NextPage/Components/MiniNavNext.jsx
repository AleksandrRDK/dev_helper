export default function MiniNavNext() {
    const scrollToId = (e, id) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const links = [
        { id: 'intro', label: 'Введение' },
        { id: 'advantages', label: 'Преимущества Next.js' },
        { id: 'pages', label: 'Pages vs App Router' },
        { id: 'metadata', label: 'Метаданные' },
        { id: 'routing', label: 'Маршрутизация' },
        { id: 'data-fetching', label: 'Загрузка данных' },
        { id: 'params-searchparams', label: 'Params и SearchParams' },
        { id: 'hierarchy', label: 'Иерархия компонентов' },
        { id: 'parallel-routes', label: 'Parallel Routes' },
        { id: 'intercepting-routes', label: 'Intercepting Routes' },
        { id: 'caching', label: 'Кэширование' },
        { id: 'rsc-lifecycle', label: 'Жизненный цикл RSC' },
        { id: 'generate-static-params', label: 'generateStaticParams' },
        { id: 'api-routes', label: 'API Routes' },
        { id: 'deployment', label: 'Деплой' },
        { id: 'tips', label: 'Советы' },
        { id: 'examples', label: 'Примеры' },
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
