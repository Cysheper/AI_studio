# AI Chat Platform

A ChatGPT-like AI chat platform built with Next.js, Tailwind CSS, and React.

## Features

- **UI/UX**: 1:1 replica of ChatGPT interface.
- **Customizable**: User-provided API Key and Base URL.
- **Thinking Levels**: Light, Medium, Deep thinking modes.
- **Web Search**: Toggle for web search capability (simulated via prompt).
- **Chat History**: Local storage persistence for chat sessions.

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Configuration

Click on the "Settings" button in the sidebar to configure:
- **API Key**: Your LLM provider API key (e.g., OpenAI).
- **Base URL**: The API endpoint (e.g., `https://api.openai.com/v1`).
- **Model**: The model name (e.g., `gpt-3.5-turbo`, `gpt-4`).
- **Thinking Level**: Adjust the depth of the AI's reasoning.

## Troubleshooting

If you encounter "UNC path not supported" errors in WSL, ensure you are running commands from a proper Linux terminal and not a mixed environment that defaults to CMD.exe.
