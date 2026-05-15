# Synapse AI

![Synapse AI Dashboard](/client/public/dashboard-preview.png)

An intelligent product management workspace that uses AI to transform chaotic customer feedback into structured, prioritized feature roadmaps. Built with the MERN stack and Google's Gemini LLM.

## Features
- **AI Feedback Ingestion:** Uses Gemini API to automatically categorize user feedback (Bug, Feature, UX), extract sentiment, and auto-tag keywords.
- **Interactive Analytics Dashboard:** Real-time charts showing sentiment trends and top requested features (Recharts).
- **JWT Authentication:** Secure login and registration.
- **Modern UI:** Glassmorphic dark/light mode interface built with Tailwind CSS v4.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS v4, Zustand, Recharts, Axios
- **Backend:** Node.js, Express, Mongoose, @google/generative-ai
- **Database:** MongoDB

## Getting Started

### Prerequisites
- Node.js installed
- A MongoDB URI (or run locally using `mongodb-memory-server` as configured for demo)
- Google Gemini API Key

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/shreyashkumarsingh/synapse-ai.git
   cd synapse-ai
   ```

2. Setup Backend
   ```bash
   cd server
   npm install
   # Update the .env file with your GEMINI_API_KEY and MONGO_URI
   npm run dev
   ```

3. Setup Frontend
   ```bash
   cd ../client
   npm install
   npm run dev
   ```

The application will start with the frontend on `http://localhost:5173` and backend on `http://localhost:5000`.

## License
MIT
