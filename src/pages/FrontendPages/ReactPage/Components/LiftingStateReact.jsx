export default function LiftingStateReact() {
    return (
        <>
            <h3 className="lang__subheader" id="lifting-state">
                Lifting State Up
            </h3>

            <div className="lang__body">
                Иногда несколько компонентов должны использовать одно и то же
                состояние. В таких случаях состояние поднимают в ближайший общий
                родительский компонент.
            </div>

            <h4 className="lang__h4">Пример: два инпута делят состояние</h4>

            <pre className="lang__body">{`function TemperatureInput({ temperature, onTemperatureChange }) {
    return (
        <input
            value={temperature}
            onChange={(e) => onTemperatureChange(e.target.value)}
        />
    );
}

function Calculator() {
    const [temperature, setTemperature] = useState('');

    return (
        <>
            <TemperatureInput
                temperature={temperature}
                onTemperatureChange={setTemperature}
            />
            <TemperatureInput
                temperature={temperature}
                onTemperatureChange={setTemperature}
            />
            <p>Current temperature: {temperature}</p>
        </>
    );
}`}</pre>

            <h4 className="lang__h4">Пошагово</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Определяем общее состояние в родительском компоненте
                </li>
                <li className="lang__li">
                    Передаем значение через props дочерним компонентам
                </li>
                <li className="lang__li">
                    Дочерние компоненты уведомляют родителя через callback
                    (onChange)
                </li>
                <li className="lang__li">
                    Родитель обновляет состояние → обновляются все дочерние
                    компоненты
                </li>
            </ul>

            <h4 className="lang__h4">Почему это важно</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Обеспечивает синхронизацию данных между компонентами
                </li>
                <li className="lang__li">Избегает дублирования состояния</li>
                <li className="lang__li">
                    Поддерживает один источник правды (single source of truth)
                </li>
            </ul>

            <h4 className="lang__h4">Частые ошибки</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Создавать локальные состояния в каждом дочернем компоненте
                </li>
                <li className="lang__li">
                    Не передавать callback для обновления родителя
                </li>
                <li className="lang__li">
                    Передавать слишком много пропсов, вместо поднятия state
                    ближе к нужным компонентам
                </li>
            </ul>
        </>
    );
}
