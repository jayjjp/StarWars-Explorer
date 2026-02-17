import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Ruler, Weight, Film, User } from 'lucide-react';
import './CharacterModal.css';

const CharacterModal = ({ character, onClose }) => {
    if (!character) return null;

    return (
        <AnimatePresence>
            <div className="modal-overlay" onClick={onClose}>
                <motion.div
                    className="modal-content"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className="close-btn" onClick={onClose}>
                        <X size={24} />
                    </button>

                    <header className="modal-header">
                        <h2>{character.name}</h2>
                    </header>

                    <div className="modal-body">
                        <div className="info-grid">
                            <div className="info-item">
                                <Ruler size={18} className="icon" />
                                <span className="label">Height</span>
                                <span className="value">{character.heightInMeters} m</span>
                            </div>
                            <div className="info-item">
                                <Weight size={18} className="icon" />
                                <span className="label">Mass</span>
                                <span className="value">{character.mass} kg</span>
                            </div>
                            <div className="info-item">
                                <Calendar size={18} className="icon" />
                                <span className="label">Added</span>
                                <span className="value">{character.formattedCreatedDate}</span>
                            </div>
                            <div className="info-item">
                                <Film size={18} className="icon" />
                                <span className="label">Films</span>
                                <span className="value">{character.movieCount}</span>
                            </div>
                            <div className="info-item">
                                <User size={18} className="icon" />
                                <span className="label">Birth Year</span>
                                <span className="value">{character.birthYear}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default CharacterModal;
