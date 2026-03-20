     const chatIcon = document.getElementById("chat-icon");
const chatBox = document.getElementById("chat-box");
const emojiBtn = document.getElementById("emoji-btn");
const emojiBar = document.getElementById("emoji-bar");

chatIcon.onclick = () => {
  chatBox.style.display =
    chatBox.style.display === "block" ? "none" : "block";
};

emojiBtn.onclick = () => {
  emojiBar.style.display =
    emojiBar.style.display === "block" ? "none" : "block";
};
