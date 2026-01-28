export default function APIRoutesNext() {
    return (
        <>
            <h3 className="lang__subheader" id="api-routes">
                API Routes в Next.js
            </h3>

            <p className="lang__body">
                Next.js позволяет создавать серверные функции прямо в проекте
                через папку <strong>pages/api</strong>. Каждая функция
                автоматически становится API-эндпоинтом.
            </p>

            <h4 className="lang__h4">1. Создание простого API роута</h4>
            <p className="lang__body">
                Файл <code>pages/api/hello.js</code> создаст эндпоинт{' '}
                <code>/api/hello</code>.
            </p>
            <pre className="lang__body">{`// pages/api/hello.js
export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from Next.js API!' });
}`}</pre>

            <h4 className="lang__h4">2. Использование методов запроса</h4>
            <p className="lang__body">
                В API маршрутах можно обрабатывать разные HTTP методы: GET,
                POST, PUT, DELETE.
            </p>
            <pre className="lang__body">{`// pages/api/posts.js
let posts = [];

export default function handler(req, res) {
  if (req.method === 'GET') {
    res.status(200).json(posts);
  } else if (req.method === 'POST') {
    const newPost = req.body;
    posts.push(newPost);
    res.status(201).json(newPost);
  } else {
    res.status(405).json({ message: 'Метод не разрешен' });
  }
}`}</pre>

            <h4 className="lang__h4">3. Динамические API роуты</h4>
            <p className="lang__body">
                Можно создавать динамические API роуты через квадратные скобки.
            </p>
            <pre className="lang__body">{`// pages/api/posts/[id].js
let posts = [
  { id: 1, title: 'Первый пост' },
  { id: 2, title: 'Второй пост' }
];

export default function handler(req, res) {
  const { id } = req.query;
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) {
    res.status(404).json({ message: 'Пост не найден' });
    return;
  }

  if (req.method === 'GET') {
    res.status(200).json(post);
  } else if (req.method === 'DELETE') {
    posts = posts.filter(p => p.id !== parseInt(id));
    res.status(200).json({ message: 'Пост удален' });
  } else {
    res.status(405).json({ message: 'Метод не разрешен' });
  }
}`}</pre>

            <h4 className="lang__h4">4. Пример вызова API из компонента</h4>
            <p className="lang__body">
                Можно использовать fetch или SWR для получения данных с API
                роутов.
            </p>
            <pre className="lang__body">{`import useSWR from 'swr';

const fetcher = url => fetch(url).then(res => res.json());

export default function Posts() {
  const { data, error } = useSWR('/api/posts', fetcher);

  if (error) return <div>Ошибка загрузки</div>;
  if (!data) return <div>Загрузка...</div>;

  return (
    <div>
      {data.map(post => (
        <div key={post.id}>{post.title}</div>
      ))}
    </div>
  );
}`}</pre>

            <h4 className="lang__h4">5. Примечания</h4>
            <ul className="lang__ul">
                <li className="lang__li">
                    API роуты живут только на сервере и не попадают в бандл
                    клиента.
                </li>
                <li className="lang__li">
                    Можно использовать любую серверную логику, подключение к
                    базе данных, сторонние API.
                </li>
                <li className="lang__li">
                    Динамические маршруты позволяют создавать REST-подобные
                    эндпоинты.
                </li>
            </ul>
        </>
    );
}
