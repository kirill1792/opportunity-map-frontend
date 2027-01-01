import { useAuth } from "../../useAuth";
import { NavLink, Outlet } from "react-router-dom";

import "./AppLayout.css";

export function AppLayout() {
    const { user } = useAuth();
    return (
        <div className="app-layout">
            <header className="app-header">
                <div className="app-header__content">
                    <NavLink to="/opportunities" className="app-brand">
                        Opportunity Map
                    </NavLink>

                    <nav className="app-navigation">
                        <NavLink
                            to="/opportunities"
                            className={({ isActive }) =>
                                isActive
                                    ? "app-navigation__link app-navigation__link--active"
                                    : "app-navigation__link"
                            }
                        >
                            Opportunities
                        </NavLink>

                        <NavLink
                            to={user ? "/profile" : "/login"}
                            className={({ isActive }) =>
                                isActive
                                    ? "app-navigation__link app-navigation__link--active"
                                    : "app-navigation__link"
                            }
                        >
                            {user ? "Profile" : "Sign in"}
                        </NavLink>
                    </nav>
                </div>
            </header>

            <main className="app-main">
                <Outlet />
            </main>
        </div>
    );
}