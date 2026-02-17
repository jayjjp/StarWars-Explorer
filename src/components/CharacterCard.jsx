import React from 'react';
import { motion } from 'framer-motion';
import './CharacterCard.css';

const CharacterCard = ({ character, onClick }) => {
    return (
        <motion.div
            className="character-card"
            whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(255, 232, 31, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onClick(character)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <h3>{character.name}</h3>
            <div className="card-decoration"></div>
        </motion.div>
    );
};

export default CharacterCard;
