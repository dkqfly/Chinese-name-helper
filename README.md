# Chinese Name Generator

An intelligent web application that generates beautiful Chinese names using Kimi AI.

## Features

✨ **AI-Powered Generation** - Leverages Kimi large language model to create meaningful Chinese names
🔄 **Two Generation Modes** - Quick Generate (simple and fast) or Detailed Generate (full customization)
🎯 **Customizable** - Choose gender, meaning, surname, length, style, favorite characters, and more
⭐ **Rarity Scoring** - AI evaluates and scores how rare each name is (0-100)
🌍 **Bilingual Support** - Switch between English and Chinese interfaces
📜 **History Saving** - Save your favorite names and view them later
💬 **Smart Feedback** - Tell the AI what you like/dislike, and it will regenerate accordingly

## Setup & Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Edit `.env` and add your Kimi API key:
   ```
   KIMI_API_KEY=your_actual_api_key
   ```
5. Start the server:
   ```bash
   npm start
   ```
6. Open your browser and go to: `http://localhost:3001`

## How It Works

1. Choose your generation mode
2. Answer simple questions about your preferences
3. Get a beautiful Chinese name with detailed meaning explanation
4. Save it or request a new one based on feedback

Perfect for anyone looking for a meaningful Chinese name! Powered by Moonshot AI's Kimi model.