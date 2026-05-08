import React, { useState, useRef } from 'react';
import useInterview from '../hooks/useInterview';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import '../styles/home.css';

const Home = () => {
    const [jobDescription, setJobDescription] = useState('');
    const [selfDescription, setSelfDescription] = useState('');
    const [uploadedFile, setUploadedFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);

    const fileInputRef = useRef(null);
    const { createInterviewReport } = useInterview()
    const { loading, singleInterviewReport } = useSelector((state) => state.interview)
    const navigate = useNavigate();

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileInput = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file) => {
        setUploadedFile(file);
    };

    const removeFile = () => {
        setUploadedFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append('resume', uploadedFile);
        formData.append('jobDescription', jobDescription);
        formData.append('selfDescription', selfDescription);

        const response = await createInterviewReport({ formData });
        if (response.success) {
            navigate(`/interview-report/${response.data._id}`);
        }

    };

    return (
        <div className="home-page">
            {/* Background Decorative Elements */}
            <div className="home-bg-glow home-bg-glow--orange"></div>
            <div className="home-bg-glow home-bg-glow--yellow"></div>

            {/* Hero Section */}
            <section className="home-hero">
                <h1 className="home-hero-title">
                    Create Your Personalized <span className="home-text-gradient">Interview Strategy</span>
                </h1>
                <p className="home-hero-subtitle">
                    Upload your resume and target role details to generate an AI-powered interview preparation roadmap.
                </p>
            </section>

            {/* Main Content Container */}
            <main className="home-main-container">
                <div className="home-glass-card">
                    <div className="home-split-layout">

                        {/* Left Section - Job Description */}
                        <div className="home-section home-section--left">
                            <div className="home-section-header">
                                <div className="home-section-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                </div>
                                <h2 className="home-section-title">Target Job Description</h2>
                                <span className="home-tag-required">Required</span>
                            </div>

                            <div className="home-textarea-wrapper">
                                <textarea
                                    className="home-textarea"
                                    placeholder="Paste the job description here..."
                                    value={jobDescription}
                                    onChange={(e) => setJobDescription(e.target.value)}
                                ></textarea>
                                <div className="home-char-counter">
                                    {jobDescription.length} chars
                                </div>
                            </div>
                        </div>

                        {/* Right Section - Profile */}
                        <div className="home-section home-section--right">
                            <div className="home-section-header">
                                <div className="home-section-icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                                </div>
                                <h2 className="home-section-title">Your Profile</h2>
                            </div>

                            {!uploadedFile ? (
                                <div
                                    className={`home-upload-area ${isDragging ? 'home-upload-area--dragging' : ''}`}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileInput}
                                        style={{ display: 'none' }}
                                        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                                    />
                                    <div className="home-upload-icon-wrapper">
                                        <svg className="home-upload-icon" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                    </div>
                                    <p className="home-upload-text">Click to upload or drag & drop</p>
                                    <p className="home-upload-subtext">PDF, DOCX, PNG or JPG (max. 10MB)</p>
                                </div>
                            ) : (
                                <div className="home-file-preview">
                                    <div className="home-file-icon">
                                        {uploadedFile.type.includes('pdf') ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M9 15v-4"></path><path d="M12 15v-4"></path><path d="M15 15v-4"></path></svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                                        )}
                                    </div>
                                    <div className="home-file-details">
                                        <p className="home-file-name">{uploadedFile.name}</p>
                                        <p className="home-file-meta">{uploadedFile.type.includes('pdf') ? 'PDF Document' : uploadedFile.type.includes('image') ? 'Image' : 'Document'} • {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                                    </div>
                                    <button className="home-file-remove" onClick={removeFile} aria-label="Remove file">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                    </button>
                                </div>
                            )}

                            <div className="home-divider">
                                <span className="home-divider-text">OR</span>
                            </div>

                            <div className="home-textarea-wrapper">
                                <textarea
                                    className="home-textarea home-textarea--small"
                                    placeholder="Briefly describe your experience, skills, and background..."
                                    value={selfDescription}
                                    onChange={(e) => setSelfDescription(e.target.value)}
                                ></textarea>
                            </div>

                        </div>
                    </div>

                    {/* Bottom Area */}
                    <div className="home-bottom-area">
                        <div className="home-info-card">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                            <span>Either Resume or Self Description is required to generate a personalized strategy.</span>
                        </div>

                        <button className="home-cta-button" onClick={handleSubmit} disabled={loading}>
                            {loading ? (
                                <span className="home-loading-content">
                                    <svg className="home-spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="12" y1="2" x2="12" y2="6"></line>
                                        <line x1="12" y1="18" x2="12" y2="22"></line>
                                        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                                        <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                                        <line x1="2" y1="12" x2="6" y2="12"></line>
                                        <line x1="18" y1="12" x2="22" y2="12"></line>
                                        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                                        <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
                                    </svg>
                                    Generating...
                                </span>
                            ) : (
                                <>
                                    <span className="home-cta-text">Generate My Interview Strategy</span>
                                    <svg className="home-cta-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                    <div className="home-cta-glow"></div>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Home;