export default function CustomHooksReact() {
    return (
        <>
            <h3 className="lang__subheader" id="customHooks">
                Custom Hooks
            </h3>

            <div className="lang__body">
                <strong>Custom Hooks</strong> — это функции, которые используют
                другие хуки и позволяют переиспользовать логику между
                компонентами.
                <br />
                Они должны начинаться с <strong>use</strong> по правилам React.
            </div>

            <h4 className="lang__h4">Пример: useCounter</h4>

            <pre className="lang__body">{`function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);

    const increment = () => setCount(prev => prev + 1);
    const decrement = () => setCount(prev => prev - 1);
    const reset = () => setCount(initialValue);

    return { count, increment, decrement, reset };
}

function Counter() {
    const { count, increment, decrement, reset } = useCounter(5);

    return (
        <div>
            <p>{count}</p>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
}`}</pre>

            <h4 className="lang__h4">Правила для Custom Hooks</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Имя должно начинаться с <strong>use</strong>
                </li>
                <li className="lang__li">
                    Можно использовать любые стандартные хуки внутри
                </li>
                <li className="lang__li">
                    Нельзя вызывать хуки условно или в циклах внутри custom hook
                </li>
            </ul>

            <h4 className="lang__h4">Пример: useFetch</h4>

            <pre className="lang__body">{`function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        fetch(url)
            .then(res => res.json())
            .then(setData)
            .catch(setError)
            .finally(() => setLoading(false));
    }, [url]);

    return { data, loading, error };
}

// Использование
function Users() {
    const { data, loading, error } = useFetch('https://api.example.com/users');

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error!</p>;

    return (
        <ul>
            {data.map(user => <li key={user.id}>{user.name}</li>)}
        </ul>
    );
}`}</pre>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Не начинать имя с use → React не распознаёт как хук
                </li>
                <li className="lang__li">
                    Вызывать хуки условно внутри custom hook
                </li>
                <li className="lang__li">
                    Смешивать логику разных concerns внутри одного хука
                </li>
            </ul>
        </>
    );
}
