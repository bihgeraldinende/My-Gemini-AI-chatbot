console.log("script running");

const apikey = "AIzaSyDJ9n5dh5Ggf2EFngmtNhs5vxXYucqpMns";

const chatBot = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(message, className) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", className);
  msgDiv.textContent = message;
  chatBot.appendChild(msgDiv);
  chatBot.scrollTop = chatBot.scrollHeight;
}

function showTyping() {
  const typingDiv = document.createElement("div");
  typingDiv.classList.add("message", "bot-message");
  typingDiv.textContent = "AI is typing...";
  chatBot.appendChild(typingDiv);
  chatBot.scrollTop = chatBot.scrollHeight;
  return typingDiv;
}

async function getBotReply(userMessage) {
  const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apikey}`;

  try {
    const response = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: userMessage }] }]
      })
    });

    const data = await response.json();
    console.log(data);

    return (
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response from AI"
    );
  } catch (error) {
    console.error(error);
    return "Error getting response";
  }
}

/* ✅ BUTTON IS LINKED HERE (ONLY ONCE) */
sendBtn.addEventListener("click", async () => {
  const message = userInput.value.trim();
  if (message === "") return;

  addMessage(message, "user-message");
  userInput.value = "";

  const typingDiv = showTyping();
  const botReply = await getBotReply(message);
  typingDiv.remove();

  addMessage(botReply, "bot-message");
  localStorage.setItem("chatHistory", chatBot.innerHTML);
});

/* ✅ ENTER KEY SUPPORT */
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendBtn.click();
  }
});