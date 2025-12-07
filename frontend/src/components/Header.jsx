import React from 'react';
import '../styles/index.css';

const Header = ({ user, onLogout }) => {
    return (
        <header className="app-header">
            <div className="header-container">
                <div className="header-left">
                    <h1>Company Management</h1>
                </div>

                <div className="header-right">
                    <div className="user-info">
                        <span className="user-name">
                            {user?.firstName || user?.username}
                        </span>
                        <span className="user-role">
                            ({user?.role})
                        </span>
                    </div>

                    <button
                        className="logout-btn"
                        onClick={onLogout}
                    >
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
