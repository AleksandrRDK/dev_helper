import './Header.scss';
import HeaderNavigation from '@/components/HeaderNavigation/HeaderNavigation';

function Header() {
    return (
        <header className="header">
            <div className="container">
                <div className="header__wrapper">
                    <h1 className="header__title">Helper</h1>
                    <hr className="header__hr" />
                    <HeaderNavigation />
                </div>
            </div>
        </header>
    );
}

export default Header;
