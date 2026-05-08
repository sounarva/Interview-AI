import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAuth } from '../../../features/auth/hooks/useAuth';
import './navbar.css';

const Navbar = () => {
    const { user } = useSelector(state => state.auth);
    const { logoutUser } = useAuth();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleLogout = async () => {
        await logoutUser();
    };

    const getDisplayName = () => {
        if (!user || !user.email) return 'User';
        return user.email.split('@')[0];
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <span className="navbar-brand-highlight">Interview</span> AI
            </div>
            
            <div className="navbar-right">
                <div className="navbar-profile-container" ref={dropdownRef}>
                    <button className="navbar-profile-btn" onClick={toggleDropdown}>
                        <div className="navbar-profile-icon">
                            {getDisplayName().charAt(0).toUpperCase()}
                        </div>
                        <span className="navbar-profile-name">{getDisplayName()}</span>
                        <svg 
                            className={`navbar-chevron ${isDropdownOpen ? 'open' : ''}`} 
                            xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                        >
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>
                    
                    {isDropdownOpen && (
                        <div className="navbar-dropdown">
                            <button className="navbar-dropdown-item" onClick={handleLogout}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                    <polyline points="16 17 21 12 16 7"></polyline>
                                    <line x1="21" y1="12" x2="9" y2="12"></line>
                                </svg>
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
