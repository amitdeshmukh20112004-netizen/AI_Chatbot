
# AI Chatbot

A Python-based AI chatbot with a custom HTML interface and OpenRouter.

## Features

- AI-powered conversations
- Interactive chat interface
- Conversation history
- Clear conversation option
- Environment variable configuration
- Error handling

## Requirements

- Python 3.10 or newer
- VS Code
- OpenRouter API key
- Internet connection

## Installation

### Step 1: Open the project

Open the AI_Chatbot folder in VS Code.

### Step 2: Create virtual environment

```bash
python -m venv .venv
```

### Step 3: Activate environment

Windows:

```bash
.venv\Scripts\activate
```

Mac/Linux:

```bash
source .venv/bin/activate
```

### Step 4: Install packages

```bash
pip install -r requirements.txt
```

### Step 5: Configure API key

Copy `.env.example` to `.env` and add your OpenRouter API key.

### Step 6: Run application

```bash
python app.py
```

Open `http://localhost:5000` in your browser.

## Technologies

- Python
- Flask
- HTML, CSS, and JavaScript
- OpenAI API
- CSS
- Python Dotenv

## OpenRouter configuration

The application reads `OPENROUTER_API_KEY` from `.env` and routes chat requests to
OpenRouter. Set `OPENAI_MODEL` to an OpenRouter model ID such as
`openai/gpt-4.1-mini`. If the model has no provider prefix, the app adds `openai/`
automatically.
