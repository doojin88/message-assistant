# Message Assistant

A persona-based AI message transformation tool.

## Features
- **Persona Selector**: Choose from 5 default personas (Business, Friendly, SNS, etc.) or create your own.
- **Instant Transformation**: Convert rough drafts into polished messages.
- **Custom Personas**: Create, edit, and delete your own personas.
- **Local Storage**: Your custom personas are saved to your browser.
- **Export/Import**: Backup your personas to JSON.

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env.local` file in the root directory and add your Google Gemini API Key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack
- Next.js 14 (App Router)
- Tailwind CSS
- shadcn/ui
- zustand (State Management)
- Google Gemini API

## Project Structure
- `src/components/features`: Core application logic (Workspace, Grid, Dialog).
- `src/hooks`: State management stores.
- `src/app/api`: Backend API routes.
