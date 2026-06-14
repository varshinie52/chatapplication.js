function sendMessage() {
  let input = document.getElementById("messageInput");
  let chatBox = document.getElementById("chatBox");

  let message = input.value.trim();

  if (message === "") return;

  // create message bubble
  let msgDiv = document.createElement("div");
  msgDiv.textContent = message;
  msgDiv.classList.add("message");

  // add styling for user message
  msgDiv.style.background = "#dcf8c6";
  msgDiv.style.padding = "8px";
  msgDiv.style.margin = "5px";
  msgDiv.style.borderRadius = "5px";
  msgDiv.style.maxWidth = "80%";

  chatBox.appendChild(msgDiv);

  // auto scroll bottom
  chatBox.scrollTop = chatBox.scrollHeight;

  // clear input
  input.value = "";
}