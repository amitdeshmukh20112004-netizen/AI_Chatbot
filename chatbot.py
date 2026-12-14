

from openai import OpenAI
from config import API_BASE_URL, API_KEY, MODEL, SYSTEM_PROMPT


def get_ai_response(messages):
    if not API_KEY:
        return "Please add your OpenRouter API key to the .env file."

    try:
        client = OpenAI(
            api_key=API_KEY,
            base_url=API_BASE_URL,
        )

        conversation = [
            {"role": "system", "content": SYSTEM_PROMPT}
        ]

        conversation.extend(messages[-20:])

        response = client.chat.completions.create(
            model=MODEL,
            messages=conversation,
            temperature=0.7,
            max_tokens=1000
        )

        return response.choices[0].message.content or "No response."

    except Exception as error:
        return f"AI Error: {error}"
