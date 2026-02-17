import axios from 'axios';
import { Character } from '../models/Character';

const BASE_URL = 'https://swapi.dev/api';

class SwapiService {
    /**
     * Fetches characters with pagination.
     * @param {number} page - The page number to fetch.
     * @returns {Promise<{characters: Character[], next: string|null, previous: string|null, count: number}>}
     */
    static async getPeople(page = 1) {
        try {
            const response = await axios.get(`${BASE_URL}/people/?page=${page}`);
            const { results, next, previous, count } = response.data;

            const characters = results.map(data => new Character(data));

            return {
                characters,
                next,
                previous,
                count
            };
        } catch (error) {
            console.error('Error fetching Star Wars characters:', error);
            throw error;
        }
    }

    /**
     * Fetches details for a single character (if needed).
     * @param {string} id - The character ID.
     */
    static async getPerson(id) {
        try {
            const response = await axios.get(`${BASE_URL}/people/${id}/`);
            return new Character(response.data);
        } catch (error) {
            console.error(`Error fetching character with ID ${id}:`, error);
            throw error;
        }
    }
}

export default SwapiService;
