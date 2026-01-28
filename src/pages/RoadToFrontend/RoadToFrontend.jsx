import { useState } from 'react';

import './RoadToFrontend.scss';
import Box from './components/Box';

export default function RoadToFrontend() {
    const [progressMap, setProgressMap] = useState({});

    const handleProgressChange = (boxName, value) => {
        setProgressMap((prev) => ({ ...prev, [boxName]: value }));
    };

    const overallProgress =
        Object.values(progressMap).length > 0
            ? Math.round(
                  Object.values(progressMap).reduce((sum, v) => sum + v, 0) /
                      Object.values(progressMap).length
              )
            : 0;
    //     'Next js':[],
    //     'Docker':[],
    //     'Rest API':[],}

    return (
        <div className="container">
            <section className="frontend">
                <div className="overall-progress">
                    <span>Общий прогресс: {overallProgress}%</span>
                    <div className="overall-progress__bar">
                        <div
                            className="overall-progress__bar-fill"
                            style={{ width: `${overallProgress}%` }}
                        />
                    </div>
                </div>
                <div className="box box__frontend">Frontend</div>
                <div className="frontend__wrapper">
                    <Box
                        title="React"
                        className="box__react"
                        stackItems={[
                            { title: 'Hooks', status: 'todo' },
                            {
                                title: 'Controlled / uncontrolled components',
                                status: 'todo',
                            },
                            { title: 'Lifting state up', status: 'todo' },
                            {
                                title: 'Props drilling vs Context',
                                status: 'todo',
                            },
                            { title: 'Conditional rendering', status: 'todo' },
                            { title: 'Lists & keys', status: 'todo' },
                            { title: 'Error boundaries', status: 'todo' },
                        ]}
                        onProgressChange={(v) =>
                            handleProgressChange('React', v)
                        }
                    />
                    <Box
                        title="TypeScript"
                        className="box__typescript"
                        stackItems={[
                            { title: 'Типизация функций', status: 'todo' },
                            { title: 'Interfaces vs Types', status: 'todo' },
                            { title: 'Generics', status: 'todo' },
                            {
                                title: 'Utility types (Partial, Pick, Omit, Record)',
                                status: 'todo',
                            },
                            { title: 'Narrowing', status: 'todo' },
                            { title: 'unknown vs any', status: 'todo' },
                            { title: 'Enum', status: 'todo' },
                            { title: 'Типизация API-ответов', status: 'todo' },
                            {
                                title: 'Типизация React компонентов',
                                status: 'todo',
                            },
                        ]}
                        onProgressChange={(v) =>
                            handleProgressChange('TypeScript', v)
                        }
                    />
                    <Box
                        title="JavaScript"
                        className="box__javascript"
                        stackItems={[
                            { title: 'Типы данных', status: 'done' },
                            {
                                title: 'Scope(область видимости), hoisting',
                                status: 'done',
                            },
                            { title: 'регулярные выражения', status: 'done' },
                            { title: 'this', status: 'done' },
                            { title: 'Closures', status: 'done' },
                            { title: 'Prototypes', status: 'done' },
                            { title: 'Event loop', status: 'done' },
                            {
                                title: 'Microtasks / Macrotasks',
                                status: 'done',
                            },
                            {
                                title: 'Garbage collection (на уровне понимания)',
                                status: 'done',
                            },
                            { title: 'Promises', status: 'done' },
                            { title: 'async/await', status: 'done' },
                            {
                                title: 'Promise.all / race / allSettled',
                                status: 'done',
                            },
                            { title: 'Обработка ошибок', status: 'done' },
                            {
                                title: 'Array methods (map, filter, reduce)',
                                status: 'done',
                            },
                            { title: 'Immutable подход', status: 'done' },
                            { title: 'Deep / shallow copy', status: 'done' },
                            { title: 'DOM API', status: 'done' },
                            {
                                title: 'Events (bubbling / capturing)',
                                status: 'done',
                            },
                            {
                                title: 'Fetch / AbortController',
                                status: 'done',
                            },
                            { title: 'коды ошибок 4хх/5хх', status: 'done' },
                            { title: 'Web Storage', status: 'done' },
                            {
                                title: 'IntersectionObserver / ResizeObserver',
                                status: 'done',
                            },
                        ]}
                        onProgressChange={(v) =>
                            handleProgressChange('JavaScript', v)
                        }
                    />
                    <Box
                        title="Testing"
                        className="box__github"
                        modalWidth="40%"
                        stackItems={[
                            { title: 'Jest', status: 'done' },
                            { title: 'React Testing Library', status: 'todo' },
                            { title: 'Playwright', status: 'todo' },
                        ]}
                        onProgressChange={(v) =>
                            handleProgressChange('Testing', v)
                        }
                    />
                    <Box
                        title="Seo"
                        className="box__github"
                        modalWidth="40%"
                        stackItems={[
                            { title: 'Основы SEO', status: 'todo' },
                            { title: 'Ключевые слова', status: 'todo' },
                            {
                                title: 'Метатеги (title, description)',
                                status: 'todo',
                            },
                            { title: 'URL структура', status: 'todo' },
                            {
                                title: 'Внутренняя перелинковка',
                                status: 'todo',
                            },
                            {
                                title: 'robots.txt / sitemap.xml',
                                status: 'todo',
                            },
                            {
                                title: 'Скорость загрузки страницы',
                                status: 'todo',
                            },
                            { title: 'Мобильная адаптивность', status: 'todo' },
                            {
                                title: 'Аналитика (Google Search Console)',
                                status: 'todo',
                            },
                        ]}
                        onProgressChange={(v) => handleProgressChange('Seo', v)}
                    />
                    <Box
                        title="GitHub"
                        className="box__github"
                        modalWidth="60%"
                        stackItems={[
                            { title: 'Git базовые команды', status: 'todo' },
                            { title: 'Создание репозитория', status: 'todo' },
                            {
                                title: 'Клонирование репозитория',
                                status: 'todo',
                            },
                            { title: 'Коммиты и история', status: 'todo' },
                            { title: 'Ветки (branch)', status: 'todo' },
                            { title: 'Merge / Pull Request', status: 'todo' },
                            { title: 'Решение конфликтов', status: 'todo' },
                            { title: 'GitHub Issues', status: 'todo' },
                            { title: 'GitHub Actions (CI/CD)', status: 'todo' },
                            { title: 'GitHub Pages / деплой', status: 'todo' },
                        ]}
                        onProgressChange={(v) =>
                            handleProgressChange('GitHub', v)
                        }
                    />
                    <Box
                        title="Next"
                        className="box__next"
                        modalWidth="60%"
                        stackItems={[
                            { title: 'Git базовые команды', status: 'todo' },
                        ]}
                        onProgressChange={(v) =>
                            handleProgressChange('Next', v)
                        }
                    />
                </div>
            </section>
        </div>
    );
}
