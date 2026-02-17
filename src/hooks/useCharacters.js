import { useState, useEffect, useCallback } from 'react';
import SwapiService from '../services/SwapiService';

export const useCharacters = (initialPage = 1) => {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(initialPage);
    const [hasNext, setHasNext] = useState(false);
    const [hasPrev, setHasPrev] = useState(false);
    const [totalPages, setTotalPages] = useState(0);

    const fetchCharacters = useCallback(async (pageNum) => {
        setLoading(true);
        setError(null);
        try {
            const { characters: fetchedCharacters, next, previous, count } = await SwapiService.getPeople(pageNum);
            setCharacters(fetchedCharacters);
            setHasNext(!!next);
            setHasPrev(!!previous);
            setTotalPages(Math.ceil(count / 10)); // SWAPI returns 10 per page
        } catch (err) {
            setError('Failed to fetch character data. Please check your connection or try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCharacters(page);
    }, [page, fetchCharacters]);

    const nextPage = () => {
        if (hasNext) setPage(p => p + 1);
    };

    const prevPage = () => {
        if (hasPrev) setPage(p => p - 1);
    };

    const goToPage = (num) => {
        if (num >= 1 && num <= totalPages) {
            setPage(num);
        }
    };

    const retry = () => {
        fetchCharacters(page);
    };

    return {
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
    };
};
