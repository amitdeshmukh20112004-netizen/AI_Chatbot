const form = document.querySelector("#chat-form");
const input = document.querySelector("#message-input");
const sendButton = document.querySelector("#send-button");
const messagesElement = document.querySelector("#messages");
const welcome = document.querySelector("#welcome");
const chatStage = document.querySelector("#chat-stage");
const sidebar = document.querySelector("#sidebar");
const backdrop = document.querySelector("#sidebar-backdrop");

let conversation = [];
let isSending = false;

function setSidebar(open) {
    sidebar.classList.toggle("open", open);
    backdrop.classList.toggle("visible", open);
}

function autoResize() {
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, 160)}px`;
}

function scrollToLatest() {
    chatStage.scrollTo({ top: chatStage.scrollHeight, behavior: "smooth" });
}

function addMessage(role, content) {
    welcome.hidden = true;

    const message = document.createElement("article");
    message.className = `message ${role}`;

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = role === "user" ? "YOU" : "AI";

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = content;

    message.append(avatar, bubble);
    messagesElement.append(message);
    scrollToLatest();
    return bubble;
}

function addTypingIndicator() {
    const bubble = addMessage("assistant", "");
    bubble.className = "bubble typing";
    bubble.setAttribute("aria-label", "AI is thinking");
    bubble.innerHTML = "<i></i><i></i><i></i>";
    return bubble;
}

async function sendMessage(content) {
    if (isSending || !content.trim()) return;

    isSending = true;
    sendButton.disabled = true;
    input.value = "";
    autoResize();

    conversation.push({ role: "user", content });
    addMessage("user", content);
    const typing = addTypingIndicator();

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: conversation }),
        });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "The request failed.");
        }

        typing.className = "bubble";
        typing.removeAttribute("aria-label");
        typing.textContent = data.response;
        conversation.push({ role: "assistant", content: data.response });
    } catch (error) {
        typing.className = "bubble";
        typing.removeAttribute("aria-label");
        typing.textContent = error.message;
    } finally {
        isSending = false;
        sendButton.disabled = false;
        input.focus();
        scrollToLatest();
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(input.value);
});

input.addEventListener("input", autoResize);
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        form.requestSubmit();
    }
});

document.querySelectorAll("[data-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
        input.value = button.dataset.prompt;
        autoResize();
        input.focus();
    });
});

document.querySelector("#new-chat").addEventListener("click", () => {
    conversation = [];
    messagesElement.replaceChildren();
    welcome.hidden = false;
    setSidebar(false);
    input.focus();
});

document.querySelector("#open-sidebar").addEventListener("click", () => setSidebar(true));
document.querySelector("#close-sidebar").addEventListener("click", () => setSidebar(false));
backdrop.addEventListener("click", () => setSidebar(false));

autoResize();
