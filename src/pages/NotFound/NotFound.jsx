import { Link } from 'react-router-dom';
import './NotFound.scss';

const NotFound = () => {
    return (
        <main className="not-found">
            <div className="not-found__card">
                <h1 className="not-found__title">404</h1>

                <p className="not-found__subtitle">Страница не найдена</p>

                <p className="not-found__description">
                    Похоже, вы перешли по неверному адресу или страница была
                    удалена.
                </p>

                <ul className="not-found__reasons">
                    <li>— опечатка в адресе</li>
                    <li>— устаревшая ссылка</li>
                    <li>— страница ещё в разработке</li>
                </ul>

                <Link to="/" className="not-found__button">
                    Вернуться на главную
                </Link>
            </div>
        </main>
    );
};

export default NotFound;
