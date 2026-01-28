import './CreateSection.scss';
import CodeBlock from '@/components/CodeBlock/CodeBlock';

function CreateSection() {
    return (
        <div className="container">
            <section className="createsection">
                {/* VITE */}
                <div className="createsection__column createsection__column--vite">
                    {/* React */}
                    <div className="createsection__subsection">
                        <h2 className="createsection__title">
                            ⚡ Vite + React
                        </h2>
                        <ol className="createsection__steps">
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 1:
                                </span>{' '}
                                Создать папку проекта и перейти в неё
                            </li>
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 2:
                                </span>{' '}
                                В терминале выполнить:
                                <CodeBlock
                                    code={`npm create vite@latest . -- --template react`}
                                />
                            </li>
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 3:
                                </span>{' '}
                                Установить зависимости:
                                <CodeBlock code={`npm install`} />
                            </li>
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 4:
                                </span>{' '}
                                Удалить лишние файлы: src/assets/react.svg,
                                очистить App.css , почистить App.jsx
                            </li>
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 5:
                                </span>{' '}
                                В файле vite.config.js можно настроить алиасы и
                                SCSS:
                                <CodeBlock
                                    code={`import { defineConfig } from 'vite';
  import react from '@vitejs/plugin-react';
  import path, { dirname } from 'path';
  import { fileURLToPath } from 'url';

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);

  export default defineConfig({
	plugins: [react()],
	resolve: {
	  alias: {
		'@': path.resolve(__dirname, './src'),
	  },
	},
	css: {
	  preprocessorOptions: {
		scss: {
		  additionalData: \`@use "@/styles/_variables.scss";\`,
		},
	  },
	},
  });`}
                                />
                            </li>
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 6:
                                </span>{' '}
                                Установить Sass:
                                <CodeBlock code={`npm install sass`} />
                            </li>
                        </ol>
                    </div>

                    <div className="createsection__divider"></div>

                    {/* React + TS */}
                    <div className="createsection__subsection">
                        <h2 className="createsection__title">
                            ⚡ Vite + React + TS
                        </h2>
                        <ol className="createsection__steps">
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 1:
                                </span>{' '}
                                В терминале выполнить:
                                <CodeBlock
                                    code={`npm create vite@latest . -- --template react-ts`}
                                />
                            </li>
                        </ol>
                    </div>
                </div>

                {/* CRA */}
                <div className="createsection__column createsection__column--cra">
                    {/* React */}
                    <div className="createsection__subsection">
                        <h2 className="createsection__title">
                            ⚛ CRA (Create React App)
                        </h2>
                        <ol className="createsection__steps">
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 1:
                                </span>{' '}
                                В терминале выполнить:
                                <CodeBlock
                                    code={`npx create-react-app my-app`}
                                />
                            </li>
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 2:
                                </span>{' '}
                                Перейти в папку проекта:
                                <CodeBlock code={`cd my-app`} />
                            </li>
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 3:
                                </span>{' '}
                                Удалить лишние файлы: src/logo.svg, очистить
                                App.css, App.js
                            </li>
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 4:
                                </span>{' '}
                                Установить Sass:
                                <CodeBlock code={`npm install sass`} />
                            </li>
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 5:
                                </span>{' '}
                                Запустить проект:
                                <CodeBlock code={`npm start`} />
                            </li>
                        </ol>
                    </div>

                    <div className="createsection__divider"></div>

                    {/* React + TS */}
                    <div className="createsection__subsection">
                        <h2 className="createsection__title">⚛ CRA + TS</h2>
                        <ol className="createsection__steps">
                            <li>
                                <span className="createsection__step-label">
                                    Шаг 1:
                                </span>{' '}
                                В терминале выполнить:
                                <CodeBlock
                                    code={`npx create-react-app my-app --template typescript`}
                                />
                            </li>
                        </ol>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default CreateSection;
