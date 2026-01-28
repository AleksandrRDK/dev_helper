export default function FormsReact() {
    return (
        <>
            <h3 className="lang__subheader" id="forms">
                Forms
            </h3>

            <div className="lang__body">
                В React формы обычно делаются как{' '}
                <strong>controlled components</strong>, где значение элементов
                формы хранится в состоянии компонента.
            </div>

            <h4 className="lang__h4">Пример простого контролируемого input</h4>

            <pre className="lang__body">{`function NameForm() {
    const [name, setName] = useState('');

    const handleChange = (e) => setName(e.target.value);
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitted name:', name);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={name} onChange={handleChange} />
            <button type="submit">Submit</button>
        </form>
    );
}`}</pre>

            <h4 className="lang__h4">Textarea</h4>

            <pre className="lang__body">{`const [message, setMessage] = useState('');

<textarea value={message} onChange={(e) => setMessage(e.target.value)} />`}</pre>

            <h4 className="lang__h4">Select</h4>

            <pre className="lang__body">{`const [fruit, setFruit] = useState('apple');

<select value={fruit} onChange={(e) => setFruit(e.target.value)}>
    <option value="apple">Apple</option>
    <option value="banana">Banana</option>
</select>`}</pre>

            <h4 className="lang__h4">Обработка нескольких полей</h4>

            <pre className="lang__body">{`const [form, setForm] = useState({ name: '', email: '' });

const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
};

<input name="name" value={form.name} onChange={handleChange} />
<input name="email" value={form.email} onChange={handleChange} />`}</pre>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">Забыть value → uncontrolled input</li>
                <li className="lang__li">
                    Забыть onChange → input не редактируется
                </li>
                <li className="lang__li">
                    Не использовать preventDefault на submit → страница
                    перезагружается
                </li>
            </ul>

            <h4 className="lang__h4">Советы для собеса</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Использовать controlled компоненты для предсказуемости
                </li>
                <li className="lang__li">
                    Для больших форм удобно использовать общий объект состояния
                </li>
                <li className="lang__li">
                    Можно использовать библиотеки (Formik, React Hook Form) для
                    упрощения
                </li>
            </ul>
        </>
    );
}
