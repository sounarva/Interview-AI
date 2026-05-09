import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import '../styles/register.css';
import { useAuth } from '../hooks/useAuth';
import { useSelector } from 'react-redux';
import Toast from '../../../shared/components/Toast/Toast';

const Register = () => {
    const { registerUser, googleLogin } = useAuth()
    const navigate = useNavigate()
    const { loading } = useSelector((state) => state.auth)
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [toast, setToast] = useState({ isVisible: false, isSuccess: false, message: '' });


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { username, email, password } = formData
        const response = await registerUser({ username, email, password })
        if (response.success) {
            navigate("/")
        } else {
            setToast({ isVisible: true, isSuccess: false, message: response.message });
        }
    };

    const handleGoogleSignIn = () => {
        googleLogin()
    };

    return (
        <div className="register-page">
            <Toast 
                isVisible={toast.isVisible} 
                isSuccess={toast.isSuccess} 
                message={toast.message} 
                onClose={() => setToast({ ...toast, isVisible: false })} 
            />
            {/* ── Hero Panel ── */}
            <div className="register-hero">
                {/* Noise texture overlay */}
                <div className="register-hero-noise" />

                {/* Floating decorative shapes */}
                <div className="hero-shape hero-shape--1" />
                <div className="hero-shape hero-shape--2" />
                <div className="hero-shape hero-shape--3" />
                <div className="hero-shape hero-shape--4" />
                <div className="hero-shape hero-shape--5" />

                {/* Glow orbs */}
                <div className="hero-glow hero-glow--purple" />
                <div className="hero-glow hero-glow--blue" />

                {/* Hero content */}
                <div className="hero-content">
                    <div className="hero-brand">
                        <div className="hero-brand-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                                <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                                <path d="M9 14l2 2 4-4" />
                            </svg>
                        </div>
                        <span className="hero-brand-name">InterviewAI</span>
                    </div>

                    <h1 className="hero-tagline">
                        Start your AI-powered interview journey
                    </h1>

                    <p className="hero-subtitle">
                        Practice with intelligent AI, get real-time feedback, and land your dream role with confidence.
                    </p>

                    <div className="hero-chips">
                        <div className="hero-chip">
                            <svg className="hero-chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 20V10" />
                                <path d="M18 20V4" />
                                <path d="M6 20v-4" />
                            </svg>
                            AI Feedback
                        </div>
                        <div className="hero-chip">
                            <svg className="hero-chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                            Questions from Real Interview
                        </div>
                        <div className="hero-chip">
                            <svg className="hero-chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                            </svg>
                            Dedicated Preparation Plan
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Form Panel ── */}
            <div className="register-form-panel">
                <div className="register-card">
                    {/* Header */}
                    <div className="register-header">
                        <h2 className="register-title">Create your account</h2>
                        <p className="register-subtitle">
                            Join thousands of candidates acing their interviews
                        </p>
                    </div>

                    {/* Form */}
                    <form className="register-form" onSubmit={handleSubmit}>
                        {/* Username */}
                        <div className="register-input-group">
                            <div className="register-input-wrapper">
                                <input
                                    id="register-username"
                                    className="register-input"
                                    type="text"
                                    name="username"
                                    placeholder="Username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    autoComplete="username"
                                    required
                                />
                                <label className="register-label" htmlFor="register-username">
                                    Username
                                </label>
                                <svg className="register-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="register-input-group">
                            <div className="register-input-wrapper">
                                <input
                                    id="register-email"
                                    className="register-input"
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    autoComplete="email"
                                    required
                                />
                                <label className="register-label" htmlFor="register-email">
                                    Email address
                                </label>
                                <svg className="register-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                </svg>
                            </div>
                        </div>

                        {/* Password */}
                        <div className="register-input-group">
                            <div className="register-input-wrapper">
                                <input
                                    id="register-password"
                                    className="register-input register-input--password"
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                    required
                                />
                                <label className="register-label" htmlFor="register-password">
                                    Password
                                </label>
                                <svg className="register-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <button
                                    type="button"
                                    className="register-password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    tabIndex={-1}
                                >
                                    {showPassword ? (
                                        /* Eye-off icon */
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                            <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                        </svg>
                                    ) : (
                                        /* Eye icon */
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Submit */}
                        <button type="submit" className="register-submit" id="register-submit-btn" disabled={loading}>
                            {loading ? (
                                <span className="register-loading-content">
                                    <svg className="register-spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="12" y1="2" x2="12" y2="6"></line>
                                        <line x1="12" y1="18" x2="12" y2="22"></line>
                                        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                                        <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                                        <line x1="2" y1="12" x2="6" y2="12"></line>
                                        <line x1="18" y1="12" x2="22" y2="12"></line>
                                        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                                        <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
                                    </svg>
                                    Processing...
                                </span>
                            ) : (
                                "Create Account"
                            )}
                        </button>

                        {/* Divider */}
                        <div className="register-divider">
                            <span className="register-divider-line" />
                            <span className="register-divider-text">or</span>
                            <span className="register-divider-line" />
                        </div>

                        {/* Google */}
                        <button
                            type="button"
                            className="register-google"
                            id="register-google-btn"
                            onClick={handleGoogleSignIn}
                        >
                            <svg className="register-google-icon" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            Continue with Google
                        </button>
                    </form>

                    {/* Footer */}
                    <p className="register-footer">
                        Already have an account?{' '}
                        <Link to="/login" className="register-footer-link">
                            Sign in
                        </Link>
                    </p>

                    {/* Trust Text */}
                    <p className="register-trust">
                        <svg className="register-trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        Protected by enterprise-grade security
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;