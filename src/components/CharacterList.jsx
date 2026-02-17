import React, { useState } from 'react';
import { useCharacters } from '../hooks/useCharacters';
import CharacterCard from './CharacterCard';
import CharacterModal from './CharacterModal';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './CharacterList.css';

const CharacterList = () => {
    const {
        characters,
        loading,
        error,
        page,
        nextPage,
        prevPage,
        goToPage,
        totalPages,
        hasNext,
        hasPrev,
        retry
    } = useCharacters();

    const [selectedCharacter, setSelectedCharacter] = useState(null);

    // Calculate which page numbers to show (current + 2 before + 2 after)
    const getPageNumbers = () => {
        const pages = [];
        let start = Math.max(1, page - 2);
        let end = Math.min(totalPages, start + 4);

        // Adjust start if end is at the limit
        if (end - start < 4) {
            start = Math.max(1, end - 4);
        }

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    };

    if (loading) return <Loader />;
    if (error) return <ErrorMessage message={error} onRetry={retry} />;

    return (
        <div className="character-explorer">
            <div className="character-grid">
                {characters.map((char) => (
                    <CharacterCard
                        key={char.id || char.name}
                        character={char}
                        onClick={setSelectedCharacter}
                    />
                ))}
            </div>

            <div className="pagination">
                <button
                    onClick={prevPage}
                    disabled={!hasPrev}
                    className="page-btn nav-btn"
                >
                    <ChevronLeft size={20} />
                    Previous
                </button>

                <div className="page-numbers">
                    {getPageNumbers().map(num => (
                        <button
                            key={num}
                            className={`page-num ${page === num ? 'active' : ''}`}
                            onClick={() => goToPage(num)}
                        >
                            {num}
                        </button>
                    ))}
                </div>

                <button
                    onClick={nextPage}
                    disabled={!hasNext}
                    className="page-btn nav-btn"
                >
                    Next
                    <ChevronRight size={20} />
                </button>
            </div>

            <CharacterModal
                character={selectedCharacter}
                onClose={() => setSelectedCharacter(null)}
            />
        </div>
    );
};

export default CharacterList;
