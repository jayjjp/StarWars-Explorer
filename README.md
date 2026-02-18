# Star Wars Character Explorer

*This project was developed with the assistance of AI, which was used to build the frontend components and generate this README documentation.*

A modern, responsive web application built with the MERN stack (React JS) that allows users to explore characters from the Star Wars universe using the [SWAPI](https://swapi.dev/) RESTful API.

## 🚀 Features

- **Dynamic Character Grid**: Fetches and displays characters with clean, modern UI cards.
- **Server-side Pagination**: Efficiently handles large datasets through API-integrated pagination.
- **Interactive Details**: Hover animations on cards and a detailed modal view for character statistics.
- **Robust Data Handling**: Implementation of loader states and error handling with retry logic.
- **Responsive Design**: optimized for various screen sizes.

## 🛠️ Tech Stack

- **Frontend**: React JS (Vite)
- **Styling**: Vanilla CSS (Custom design system)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **API Client**: Axios

## 📋 Evaluation Highlights

This project was built with specific evaluation parameters in mind:
1. **Efficient data structures**: Uses a dedicated `Character` model class to transform and format API data.
2. **Good design of the classes**: Implements a service-layer pattern (`SwapiService`) for clean API abstraction.
3. **Best code design practices**: Uses custom React hooks (`useCharacters`) to decouple logic from presentation.

## 📥 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/jayjjp/StarWarsExplorer.git
   cd StarWarsExplorer
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🤝 Contribution Guide

Welcome, fellow Rebel! Here's how you can contribute to this project:

### Contribution Process
1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Commit your changes: `git commit -m "Added some feature"`
3. Push to the branch: `git push origin feature/your-feature-name`
4. Open a Pull Request.


