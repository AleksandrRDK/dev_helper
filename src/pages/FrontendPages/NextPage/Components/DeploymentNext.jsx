export default function DeploymentNext() {
    return (
        <>
            <h3 className="lang__subheader" id="deployment">
                Деплой и публикация Next.js
            </h3>

            <p className="lang__body">
                Next.js легко деплоится на разные платформы, благодаря
                встроенной оптимизации. Рассмотрим основные варианты.
            </p>

            <h4 className="lang__h4">1. Деплой на Vercel</h4>
            <p className="lang__body">
                Vercel — официальная платформа для Next.js, поддерживает все
                функции фреймворка "из коробки".
            </p>
            <pre className="lang__body">{`# 1. Установите Vercel CLI
npm i -g vercel

# 2. Авторизация
vercel login

# 3. Деплой проекта
vercel

# 4. После первого деплоя достаточно
vercel --prod
`}</pre>
            <div className="lang__body">
                Vercel автоматически настраивает:
                <ul className="lang__ul">
                    <li className="lang__li">SSR, SSG, ISR</li>
                    <li className="lang__li">API Routes</li>
                    <li className="lang__li">
                        Оптимизацию изображений и сборку проекта
                    </li>
                </ul>
            </div>

            <h4 className="lang__h4">2. Деплой на Netlify</h4>
            <p className="lang__body">
                Можно использовать <strong>next-on-netlify</strong> для деплоя
                Next.js проектов на Netlify.
            </p>
            <pre className="lang__body">{`# Установка адаптера
npm install --save next-on-netlify

# В package.json заменить скрипт сборки
"scripts": {
  "build": "next build && next-on-netlify"
}

# Затем деплой через Netlify CLI
netlify deploy --prod`}</pre>

            <h4 className="lang__h4">3. Деплой через Docker</h4>
            <p className="lang__body">
                Можно упаковать проект в Docker контейнер для гибкости и
                использования на любом сервере.
            </p>
            <pre className="lang__body">{`# Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]

# Сборка контейнера
docker build -t my-next-app .

# Запуск контейнера
docker run -p 3000:3000 my-next-app`}</pre>

            <h4 className="lang__h4">4. Оптимизация перед деплоем</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Удалите неиспользуемые пакеты и компоненты
                </li>
                <li className="lang__li">
                    Используйте <code>next/image</code> для оптимизации картинок
                </li>
                <li className="lang__li">
                    Настройте <code>next.config.js</code> для кэширования и
                    оптимизации сборки
                </li>
                <li className="lang__li">
                    Проверяйте Lighthouse и Next.js Analytics для
                    производительности
                </li>
            </ul>

            <h4 className="lang__h4">5. Примечания</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    Vercel — самый простой способ с нативной поддержкой Next.js
                </li>
                <li className="lang__li">
                    Netlify и Docker дают больше контроля над окружением
                </li>
                <li className="lang__li">
                    Обязательно проверяйте работу SSR, SSG и API роутов после
                    деплоя
                </li>
            </ul>
        </>
    );
}
