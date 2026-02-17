import React from 'react';
import CharacterList from './components/CharacterList';
import './style.css';

function App() {
    return (
        <div className="App">
            <div className="container">
                <header className="header fade-in">
                    <h1>Star Wars Explorer</h1>
                    <p>Discover characters from a galaxy far, far away</p>
                </header>

                <main>
                    <CharacterList />
                </main>

                <footer style={{ textAlign: 'center', marginTop: '4rem', color: '#444', fontSize: '0.8rem' }}>
                    <p>Data provided by SWAPI</p>
                </footer>
            </div>
        </div>
    );
}

export default App;
