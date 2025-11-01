// IMPORTANT: Paste your Gemini API key into the API_KEY variable below.
// Do NOT commit your real API key to a public repo. Use environment variables in production.

const API_KEY = AIzaSyAxY04rZXrxf8UxEg8z9PMWw1VMu_1TVLQ

async function sendMessage() {
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  const userMessage = input.value.trim();
  if (!userMessage) return;

  chatBox.innerHTML += `<p><b>You:</b> ${escapeHtml(userMessage)}</p>`;
  input.value = "";

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: userMessage }] }],
        }),
      }
    );

    const data = await response.json();
    const aiMessage = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I didn't get that 🥺";

    chatBox.innerHTML += `<p><b>Ankush AI:</b> ${escapeHtml(aiMessage)}</p>`;
  } catch (err) {
    console.error(err);
    chatBox.innerHTML += `<p style="color:#ffb3c6;"><b>Ankush AI:</b> Error connecting to API. Check your key and network.</p>`;
  }

  chatBox.scrollTop = chatBox.scrollHeight;
}

function escapeHtml(unsafe) {
  return unsafe
       .replace(/&/g, "&amp;")
       .replace(/</g, "&lt;")
       .replace(/>/g, "&gt;")
       .replace(/"/g, "&quot;")
       .replace(/'/g, "&#039;");
}