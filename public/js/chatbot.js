document.addEventListener("DOMContentLoaded", () => {
  const chatToggle = document.getElementById("chat-toggle");
  const chatWindow = document.getElementById("chat-window");
  const chatIcon = document.getElementById("chat-icon");
  const closeIcon = document.getElementById("close-icon");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");

  if (!chatToggle || !chatWindow || !chatForm) return;

  let isOpen = false;

  chatToggle.addEventListener("click", () => {
    isOpen = !isOpen;
    chatWindow.classList.toggle("opacity-0", !isOpen);
    chatWindow.classList.toggle("pointer-events-none", !isOpen);
    chatWindow.classList.toggle("translate-y-6", !isOpen);
    if (chatIcon && closeIcon) {
      chatIcon.classList.toggle("hidden", isOpen);
      closeIcon.classList.toggle("hidden", !isOpen);
    }
  });

  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage(message, "user");
    chatInput.value = "";

    const typingId = addMessage("Checking...", "ai");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });
      const data = await res.json();
      removeMessage(typingId);
      addMessage(data.reply || "Please call +1 (780) 604-6878 or visit our Contact page.", "ai");
    } catch (err) {
      removeMessage(typingId);
      addMessage("Unable to reach chat right now. Call +1 (780) 604-6878 for immediate assistance.", "ai");
    }
  });

  function addMessage(text, type) {
    const div = document.createElement("div");
    const id = "msg_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
    div.id = id;
    div.className =
      "text-sm p-3 rounded-lg max-w-[85%] " +
      (type === "user"
        ? "bg-[#027EC8] text-white ml-auto"
        : "bg-white border border-slate-200 text-[#030c10]");
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return id;
  }

  function removeMessage(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }
});