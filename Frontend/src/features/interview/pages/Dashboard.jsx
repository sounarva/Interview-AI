import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import '../styles/dashboard.css';
import { useSelector } from 'react-redux';
import useInterview from '../hooks/useInterview';

// ── Date Formatter ──
const formatDate = (isoString) => {
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${day} ${month} ${year} • ${hours}:${minutes} ${ampm}`;
};

const Dashboard = () => {
    const navigate = useNavigate();
    const { getAllInterviewReports } = useInterview();
    const { allInterviewReports } = useSelector((state) => state.interview);

    useEffect(() => {
        const fetchInterviewReports = async () => await getAllInterviewReports();
        fetchInterviewReports();
    }, []);

    const handleOpenReport = (reportId) => {
        navigate(`/interview-report/${reportId}`);
    };

    const handleCreateNew = () => {
        navigate('/');
    };

    return (
        <div className="dashboard-page">
            {/* Background Effects */}
            <div className="dashboard-noise-overlay"></div>
            <div className="dashboard-bg-glow dashboard-bg-glow--1"></div>
            <div className="dashboard-bg-glow dashboard-bg-glow--2"></div>
            <div className="dashboard-bg-glow dashboard-bg-glow--3"></div>

            {/* Floating Particles */}
            <div className="dashboard-particle"></div>
            <div className="dashboard-particle"></div>
            <div className="dashboard-particle"></div>
            <div className="dashboard-particle"></div>
            <div className="dashboard-particle"></div>

            {/* Hero Section */}
            <section className="dashboard-hero">
                <div className="dashboard-hero-badge">
                    <span className="dashboard-hero-badge-dot"></span>
                    AI-Powered Reports
                </div>

                <h1 className="dashboard-hero-title">
                    Interview AI{' '}
                    <span className="dashboard-hero-title-gradient">Dashboard</span>
                </h1>

                <p className="dashboard-hero-subtitle">
                    Access and manage all your AI-generated interview preparation reports.
                </p>

                <div className="dashboard-hero-divider"></div>
            </section>

            {/* Reports Container */}
            <main className="dashboard-reports-container">
                <div className="dashboard-reports-header">
                    <h2 className="dashboard-reports-title">
                        <span className="dashboard-reports-title-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </span>
                        Recent Reports
                    </h2>
                    <span className="dashboard-reports-count">
                        {allInterviewReports?.length} reports
                    </span>
                </div>

                {allInterviewReports?.length > 0 ? (
                    <div className="dashboard-reports-list">
                        {allInterviewReports.map((report) => (
                            <div key={report._id} onClick={() => handleOpenReport(report._id)} className="dashboard-report-card">
                                {/* Accent line */}
                                <div className="dashboard-card-accent"></div>

                                {/* Icon */}
                                <div className="dashboard-card-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                        <polyline points="14 2 14 8 20 8"></polyline>
                                        <line x1="16" y1="13" x2="8" y2="13"></line>
                                        <line x1="16" y1="17" x2="8" y2="17"></line>
                                    </svg>
                                </div>

                                {/* Info */}
                                <div className="dashboard-card-info">
                                    <h3 className="dashboard-card-title">{report.title}</h3>
                                    <p className="dashboard-card-id">
                                        <span className="dashboard-card-id-label">Report ID: </span>
                                        {report._id}
                                    </p>
                                </div>

                                {/* Date badge */}
                                <div className="dashboard-card-date-badge">
                                    <span className="dashboard-card-date-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10"></circle>
                                            <polyline points="12 6 12 12 16 14"></polyline>
                                        </svg>
                                    </span>
                                    <span className="dashboard-card-date-text">
                                        {formatDate(report.createdAt)}
                                    </span>
                                </div>

                                {/* Action button */}
                                <button
                                    className="dashboard-card-action"
                                    onClick={() => handleOpenReport(report._id)}
                                >
                                    <span className="dashboard-card-action-text">Open Report</span>
                                    <span className="dashboard-card-action-icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                            <polyline points="12 5 19 12 12 19"></polyline>
                                        </svg>
                                    </span>
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="dashboard-empty-state">
                        <div className="dashboard-empty-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="12" y1="12" x2="12" y2="18"></line>
                                <line x1="9" y1="15" x2="15" y2="15"></line>
                            </svg>
                        </div>
                        <h3 className="dashboard-empty-title">No reports generated yet.</h3>
                        <p className="dashboard-empty-subtitle">
                            Start by creating your first AI-powered interview preparation strategy.
                        </p>
                        <button className="dashboard-empty-cta" onClick={handleCreateNew}>
                            Create Your First Interview Strategy
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
