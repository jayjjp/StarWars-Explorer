import React from 'react';
import './Loader.css';

const Loader = () => {
    return (
        <div className="loader-container">
            <div className="loader"></div>
            <p>Fetching from a galaxy far, far away...</p>
        </div>
    );
};

export default Loader;
