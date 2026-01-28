export default function TSConfigTS() {
    return (
        <>
            <h3 className="lang__subheader" id="tsconfig">
                TSConfig (Конфигурация TypeScript)
            </h3>

            <div className="lang__body">
                <p>
                    <strong>tsconfig.json</strong> — это файл конфигурации
                    TypeScript, который определяет:
                </p>
                <ul className="lang__ul">
                    <li className="lang__li">Какие файлы компилировать</li>
                    <li className="lang__li">
                        Какие правила компиляции использовать
                    </li>
                    <li className="lang__li">
                        Куда выводить скомпилированный код
                    </li>
                </ul>
            </div>

            <h4 className="lang__h4">Простой пример tsconfig.json</h4>

            <pre className="lang__body">
                {`{
  "compilerOptions": {
    "target": "ES6",
    "module": "ESNext",
    "strict": true,
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "./dist",
    "rootDir": "./src",
    "skipLibCheck": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}`}
            </pre>

            <h4 className="lang__h4">Основные опции compilerOptions</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    <strong>target</strong> — версия JS для компиляции (ES5,
                    ES6/ES2015, ESNext)
                </li>
                <li className="lang__li">
                    <strong>module</strong> — тип модулей (CommonJS, ESNext,
                    UMD)
                </li>
                <li className="lang__li">
                    <strong>strict</strong> — включает все строгие проверки
                    типов
                </li>
                <li className="lang__li">
                    <strong>esModuleInterop</strong> — позволяет использовать
                    default import для CommonJS
                </li>
                <li className="lang__li">
                    <strong>forceConsistentCasingInFileNames</strong> —
                    проверяет регистр файлов
                </li>
                <li className="lang__li">
                    <strong>outDir</strong> — папка для компилированного кода
                </li>
                <li className="lang__li">
                    <strong>rootDir</strong> — исходная папка проекта
                </li>
                <li className="lang__li">
                    <strong>skipLibCheck</strong> — пропускает проверку типов в
                    библиотеках
                </li>
            </ul>

            <h4 className="lang__h4">Include и exclude</h4>

            <pre className="lang__body">
                {`{
  "include": ["src"],        // включаем все файлы из src
  "exclude": ["node_modules", "dist"] // исключаем node_modules и dist
}`}
            </pre>

            <h4 className="lang__h4">Полезные флаги strict</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    <strong>noImplicitAny</strong> — запрещает неявный тип any
                </li>
                <li className="lang__li">
                    <strong>strictNullChecks</strong> — проверка null и
                    undefined
                </li>
                <li className="lang__li">
                    <strong>strictFunctionTypes</strong> — проверка сигнатур
                    функций
                </li>
                <li className="lang__li">
                    <strong>strictBindCallApply</strong> — проверка методов
                    bind, call, apply
                </li>
            </ul>

            <h4 className="lang__h4">Пути и alias</h4>

            <pre className="lang__body">
                {`{
  "compilerOptions": {
    "baseUrl": "./src",
    "paths": {
      "@components/*": ["components/*"],
      "@utils/*": ["utils/*"]
    }
  }
}`}
            </pre>

            <div className="lang__body">
                <strong>💡 Совет:</strong> Настройка tsconfig.json позволяет
                адаптировать TypeScript под любой проект, повышает строгую
                проверку типов и улучшает совместимость с сборщиками.
            </div>
        </>
    );
}
