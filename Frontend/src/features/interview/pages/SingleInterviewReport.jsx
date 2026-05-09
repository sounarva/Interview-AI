import React, { useEffect, useState } from 'react';
import '../styles/singleInterview.css';
import { Terminal, Users, Target, Database, Layout, MessageSquare, Network } from 'lucide-react';
import { useSelector } from 'react-redux';
import useInterview from '../hooks/useInterview';
import { useParams } from 'react-router';

const SingleInterviewReport = () => {
    const [activeTab, setActiveTab] = useState('technical');
    const { singleInterviewReport, loading } = useSelector((state) => state.interview);
    const { getSingleInterviewReport } = useInterview();
    const { id: reportID } = useParams();

    useEffect(() => {
        const fetchSingleInterviewReport = async () => {
            await getSingleInterviewReport({ reportID });
        }
        fetchSingleInterviewReport();
    }, []);

    const renderIcon = (iconName) => {
        switch (iconName) {
            case 'database': return <Database size={16} />;
            case 'layout': return <Layout size={16} />;
            case 'network': return <Network size={16} />;
            default: return <MessageSquare size={16} />;
        }
    };

    if (loading || !singleInterviewReport) {
        return (
            <div className="report-container">
                <div className="report-content-wrapper">
                    {/* SKELETON LEFT SIDEBAR */}
                    <aside className="report-sidebar">
                        <div className="sidebar-header">
                            <div className="skeleton skeleton-title" style={{ width: '80%' }}></div>
                            <div className="skeleton skeleton-text" style={{ width: '50%' }}></div>
                        </div>
                        <nav className="sidebar-nav">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="skeleton skeleton-nav-item"></div>
                            ))}
                        </nav>
                    </aside>

                    {/* SKELETON CENTER CONTENT */}
                    <main className="report-main">
                        <div className="skeleton skeleton-title" style={{ width: '40%', height: '32px', marginBottom: '32px' }}></div>
                        <div className="question-list">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="question-card" style={{ border: 'none', boxShadow: 'none', background: 'var(--bg-card-hover)' }}>
                                    <div className="skeleton skeleton-title" style={{ width: '70%', height: '20px' }}></div>
                                    <div className="skeleton skeleton-text" style={{ width: '100%' }}></div>
                                    <div className="skeleton skeleton-text" style={{ width: '100%' }}></div>
                                    <div className="skeleton skeleton-text" style={{ width: '80%' }}></div>
                                </div>
                            ))}
                        </div>
                    </main>

                    {/* SKELETON RIGHT ANALYTICS */}
                    <aside className="report-analytics">
                        <div className="score-card">
                            <div className="skeleton skeleton-title" style={{ width: '50%', margin: '0 auto 16px' }}></div>
                            <div className="skeleton skeleton-circle"></div>
                            <div className="skeleton skeleton-text" style={{ width: '80%', margin: '0 auto' }}></div>
                            <div className="skeleton skeleton-text" style={{ width: '60%', margin: '8px auto 0' }}></div>
                        </div>
                        <div className="skills-gap-container">
                            <div className="skeleton skeleton-title" style={{ width: '60%', height: '20px' }}></div>
                            <div className="skills-list">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="skill-card" style={{ padding: '12px', gap: '12px', border: 'none' }}>
                                        <div className="skeleton" style={{ width: '32px', height: '32px', borderRadius: '8px' }}></div>
                                        <div className="skill-info" style={{ flex: 1 }}>
                                            <div className="skeleton skeleton-text" style={{ width: '100%', marginBottom: '8px' }}></div>
                                            <div className="skeleton" style={{ width: '100%', height: '4px' }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        );
    }

    return (
        <div className="report-container">
            <div className="report-content-wrapper">
                {/* LEFT SIDEBAR PANEL */}
                <aside className="report-sidebar">
                    <div className="sidebar-header">
                        <h1>Intelligence Report</h1>
                        <p>{singleInterviewReport?.title}</p>
                    </div>

                    <nav className="sidebar-nav">
                        <div
                            className={`nav-item ${activeTab === 'technical' ? 'active' : ''}`}
                            onClick={() => setActiveTab('technical')}
                        >
                            <span className="nav-icon"><Terminal size={18} /></span>
                            <span>Technical Questions</span>
                        </div>
                        <div
                            className={`nav-item ${activeTab === 'behavioral' ? 'active' : ''}`}
                            onClick={() => setActiveTab('behavioral')}
                        >
                            <span className="nav-icon"><Users size={18} /></span>
                            <span>Behavioral Questions</span>
                        </div>
                        <div
                            className={`nav-item ${activeTab === 'preparation' ? 'active' : ''}`}
                            onClick={() => setActiveTab('preparation')}
                        >
                            <span className="nav-icon"><Target size={18} /></span>
                            <span>Preparation Plan</span>
                        </div>
                    </nav>
                </aside>

                {/* CENTER MAIN CONTENT AREA */}
                <main className="report-main fade-in" key={activeTab}>
                    {activeTab === 'technical' && (
                        <div>
                            <h2 className="section-title">
                                <Terminal size={24} /> Technical Assessment
                            </h2>
                            <div className="question-list">
                                {singleInterviewReport?.technical_questions.map((q, index) => (
                                    <div className="question-card" key={index}>
                                        <div className="card-header">
                                            <h3>{q.question}</h3>
                                            <span className={`badge ${q.importance.toLowerCase()}`}>
                                                {q.importance}
                                            </span>
                                        </div>
                                        <div className="card-body">
                                            <div className="answer-box">
                                                <strong>AI Suggested Answer:</strong>
                                                <p style={{ marginTop: '8px' }}>{q.answer}</p>
                                            </div>
                                            <div className="intention">
                                                {q.intention}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'behavioral' && (
                        <div>
                            <h2 className="section-title">
                                <Users size={24} /> Behavioral Assessment
                            </h2>
                            <div className="question-list">
                                {singleInterviewReport?.behavioral_questions.map((q, index) => (
                                    <div className="question-card" key={index}>
                                        <div className="card-header">
                                            <h3>{q.question}</h3>
                                            <span className={`badge ${q.importance.toLowerCase()}`}>
                                                {q.importance}
                                            </span>
                                        </div>
                                        <div className="card-body">
                                            <div className="answer-box">
                                                <strong>Ideal Response Strategy:</strong>
                                                <p style={{ marginTop: '8px' }}>{q.answer}</p>
                                            </div>
                                            <div className="intention">
                                                {q.intention}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'preparation' && (
                        <div>
                            <h2 className="section-title">
                                <Target size={24} /> Actionable Roadmap
                            </h2>
                            <div className="roadmap-container">
                                <div className="roadmap-path"></div>
                                {singleInterviewReport?.preparation_plan.map((plan, index) => (
                                    <div className="roadmap-node" key={index}>
                                        <div className="node-marker">{plan.day}</div>
                                        <div className="node-content">
                                            <h4>{plan.focus}</h4>
                                            <p>{plan.tasks}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </main>

                {/* RIGHT ANALYTICS PANEL */}
                <aside className="report-analytics">
                    <div className="score-card fade-in">
                        <div className="score-title">Match Score</div>
                        <div className="score-circle" style={{ "--score": `${singleInterviewReport?.score || 0}%` }}>
                            <div className="score-value">
                                {singleInterviewReport?.score}<span>%</span>
                            </div>
                        </div>
                        <div className="score-desc">Your overall profile-to-job alignment score based on AI analysis.</div>
                    </div>

                    <div className="skills-gap-container fade-in" style={{ animationDelay: '0.1s' }}>
                        <h3>Skill Gaps Identified</h3>
                        <div className="skills-list">
                            {singleInterviewReport?.skill_gaps.map((gap, index) => (
                                <div className={`skill-card severity-${gap.severity.toLowerCase()}`} key={index}>
                                    <div className="skill-icon">
                                        {renderIcon('layout')}
                                    </div>
                                    <div className="skill-info">
                                        <div className="skill-name">{gap.skill}</div>
                                    </div>
                                    <span className={`badge ${gap.severity.toLowerCase()}`} style={{ fontSize: '0.7rem', padding: '4px 8px' }}>
                                        {gap.severity}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default SingleInterviewReport;