export default function MiniNavGit() {
    const scrollToId = (e, id) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const links = [
        { id: 'intro', label: 'Основы Git' },
        { id: 'setup', label: 'Настройка' },
        { id: 'repo', label: 'Репозитории' },
        { id: 'branch', label: 'Ветки' },
        { id: 'commit', label: 'Коммиты' },
        { id: 'sync', label: 'Pull / Push / Fetch' },
        { id: 'merge', label: 'Merge / Rebase' },
        { id: 'conflict', label: 'Конфликты и откаты' },
        { id: 'github', label: 'GitHub' },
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
