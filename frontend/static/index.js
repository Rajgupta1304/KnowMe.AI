// Change this URL to match your FastAPI endpoint
const API_URL = "https://knowme-ai-1.onrender.com/chat";
const questionInput = document.getElementById("question");
const answerBox = document.getElementById("answer");
const askBtn = document.getElementById("askBtn");
const loading = document.getElementById("loading");

function suggest(question) {
  questionInput.value = question;
  questionInput.focus();
}

async function askQuestion() {
  const question = questionInput.value.trim();

  if (!question) {
    answerBox.textContent = "Please enter a question first.";
    answerBox.classList.add("empty");
    questionInput.focus();
    return;
  }

  askBtn.disabled = true;
  askBtn.textContent = "Thinking...";
  loading.classList.add("show");

  answerBox.textContent = "";
  answerBox.classList.remove("empty");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: question,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.answer) {
      throw new Error("No answer received from the server.");
    }

    answerBox.textContent = data.answer;
  } catch (error) {
    answerBox.textContent =
      "Sorry! I couldn't connect to the AI assistant. " +
      "Please check whether the FastAPI server is running.\n\n" +
      "Error: " +
      error.message;
  } finally {
    loading.classList.remove("show");
    askBtn.disabled = false;
    askBtn.textContent = "Ask knowme.ai ↗";
  }
}

questionInput.addEventListener("keydown", function (event) {
  if (event.ctrlKey && event.key === "Enter") {
    askQuestion();
  }
});
