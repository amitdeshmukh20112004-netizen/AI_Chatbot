import os

from flask import Flask, jsonify, render_template, request

from chatbot import get_ai_response
from config import API_KEY, APP_NAME, MODEL


app = Flask(__name__)


@app.get("/")
def index():
    return render_template(
        "index.html",
        app_name=APP_NAME,
        model=MODEL,
        api_connected=bool(API_KEY),
    )


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True)
    messages = data.get("messages") if isinstance(data, dict) else None

    if not isinstance(messages, list) or not messages:
        return jsonify({"error": "A non-empty messages list is required."}), 400

    if not API_KEY:
        return jsonify({"error": "Add your OpenRouter API key to .env."}), 503

    for message in messages:
        if (
            not isinstance(message, dict)
            or message.get("role") not in {"user", "assistant"}
            or not isinstance(message.get("content"), str)
            or not message["content"].strip()
        ):
            return jsonify({"error": "Each message needs a valid role and content."}), 400

    response = get_ai_response(messages)
    if response.startswith("AI Error:"):
        return jsonify({"error": response}), 502

    return jsonify({"response": response})


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.getenv("PORT", "5000")),
        debug=False,
    )
