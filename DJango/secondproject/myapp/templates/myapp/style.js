const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        toggleBtn.innerHTML = "☀️";
    } else {
        toggleBtn.innerHTML = "🌙";
    }
});

function sendMessage(){

    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    if(input.value.trim() === "") return;

    const userMessage = document.createElement("div");
    userMessage.classList.add("message", "user-message");
    userMessage.innerText = input.value;

    chatBox.appendChild(userMessage);

    setTimeout(() => {

        const aiMessage = document.createElement("div");
        aiMessage.classList.add("message", "ai-message");
        aiMessage.innerText = "AI is processing your request...";

        chatBox.appendChild(aiMessage);
        chatBox.scrollTop = chatBox.scrollHeight;

    },1000);

    input.value = "";
}