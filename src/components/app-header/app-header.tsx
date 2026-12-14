import {
  BurgerIcon,
  ListIcon,
  Logo,
  ProfileIcon,
} from '@krgaa/react-developer-burger-ui-components';
import { Link, NavLink, useLocation } from 'react-router-dom';

import styles from './app-header.module.css';

export const AppHeader = (): React.JSX.Element => {
  const location = useLocation();
  const isConstructorActive =
    location.pathname === '/' || location.pathname.startsWith('/ingredients/');
  const isProfileActive = location.pathname.startsWith('/profile');

  return (
    <header className={styles.header}>
      <nav aria-label="Основная навигация" className={`${styles.menu} p-4`}>
        <div className={styles.menu_part_left}>
          <Link
            className={`${styles.link} ${isConstructorActive ? styles.link_active : ''}`}
            to="/"
            aria-current={location.pathname === '/' ? 'page' : isConstructorActive ? 'location' : undefined}
          >
            <BurgerIcon type={isConstructorActive ? 'primary' : 'secondary'} />
            <p className="text text_type_main-default ml-2">Конструктор</p>
          </Link>
          <NavLink
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.link_active : ''} ml-10`
            }
            to="/feed"
          >
            {({ isActive }) => (
              <>
                <ListIcon type={isActive ? 'primary' : 'secondary'} />
                <p className="text text_type_main-default ml-2">Лента заказов</p>
              </>
            )}
          </NavLink>
        </div>
        <Link className={styles.logo} to="/" aria-label="На главную">
          <Logo />
        </Link>
        <NavLink
          className={`${styles.link} ${
            isProfileActive ? styles.link_active : ''
          } ${styles.link_position_last}`}
          to="/profile"
        >
          <ProfileIcon type={isProfileActive ? 'primary' : 'secondary'} />
          <p className="text text_type_main-default ml-2">Личный кабинет</p>
        </NavLink>
      </nav>
    </header>
  );
};
