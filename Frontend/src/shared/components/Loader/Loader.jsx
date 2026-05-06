import React from 'react';
import './loader.css';

const Loader = ({ fullScreen = true, message = "Loading..." }) => {
  return (
    <div className={`loader-container ${fullScreen ? 'loader-fullscreen' : ''}`}>
      <div className="loader-spinner">
        <div className="loader-ring"></div>
        <div className="loader-ring"></div>
        <div className="loader-ring"></div>
        <div className="loader-core"></div>
      </div>
      {message && <p className="loader-text">{message}</p>}
    </div>
  );
};

export default Loader;
