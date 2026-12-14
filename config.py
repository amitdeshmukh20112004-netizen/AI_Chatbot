
import os
from dotenv import load_dotenv

load_dotenv()

APP_NAME = "AI Chatbot"

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "").strip()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "").strip()

API_KEY = OPENROUTER_API_KEY or OPENAI_API_KEY
API_BASE_URL = "https://openrouter.ai/api/v1" if OPENROUTER_API_KEY else None

MODEL = os.getenv("OPENAI_MODEL", "openai/gpt-4.1-mini").strip()
if OPENROUTER_API_KEY and "/" not in MODEL:
    MODEL = f"openai/{MODEL}"

SYSTEM_PROMPT = """
You are a helpful, friendly and intelligent AI assistant.

Your responsibilities:
1. Answer questions clearly.
2. Explain difficult topics simply.
3. Help with Python programming.
4. Assist with education and general knowledge.
5. Be polite and professional.
6. If you do not know an answer, be honest.
"""
