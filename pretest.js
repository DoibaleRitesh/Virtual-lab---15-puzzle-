window.addEventListener("DOMContentLoaded", function () {
  const submitBtn = document.getElementById("submitPretest");
  const resultDiv = document.getElementById("pretestResult");

  if (!submitBtn) {
    console.error("❌ Button with id='submitPretest' not found!");
    return;
  }
  if (!resultDiv) {
    console.error("❌ Div with id='pretestResult' not found!");
    return;
  }

  submitBtn.addEventListener("click", function () {
    // ✅ Define correct answers for 10 questions
    const answers = {
      q1: "b",
      q2: "b",
      q3: "b",
      q4: "b",
      q5: "c",
      q6: "b",
      q7: "b",
      q8: "a",
      q9: "c",
      q10: "a"
    };

    let score = 0;
    const total = Object.keys(answers).length;

    // ✅ Evaluate all answers
    for (const key in answers) {
      const selected = document.querySelector(`input[name="${key}"]:checked`);
      if (selected && selected.value === answers[key]) score++;
    }

    // ✅ Always show result feedback
    let message = "";
    if (score === total) {
      message = `<span class="text-success">🎯 Excellent! You scored ${score}/${total}. Perfect!</span>`;
    } else if (score >= total * 0.7) {
      message = `<span class="text-primary">👍 Good job! You scored ${score}/${total}. Keep practicing.</span>`;
    } else {
      message = `<span class="text-danger">⚠️ You scored ${score}/${total}. Review Branch and Bound and try again.</span>`;
    }

    resultDiv.innerHTML = message;
    resultDiv.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});
