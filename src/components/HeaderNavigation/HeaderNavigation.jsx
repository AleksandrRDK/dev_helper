import { NavLink } from 'react-router-dom';

import './HeaderNavigation.scss';

function HeaderNavigation() {
    return (
        <nav className="header__nav">
            <NavLink
                to="/"
                className={({ isActive }) =>
                    isActive
                        ? 'header__link header__link--active'
                        : 'header__link'
                }
            >
                Home
            </NavLink>
            <NavLink
                to="/frontend"
                className={({ isActive }) =>
                    isActive
                        ? 'header__link header__link--active'
                        : 'header__link'
                }
            >
                road to frontend
            </NavLink>
        </nav>
    );
}

export default HeaderNavigation;
