function calculateResult() {
  // Get all the radio buttons
  var q1 = document.querySelector('input[name="q1"]:checked');
  var q2 = document.querySelector('input[name="q2"]:checked');
  var q3 = document.querySelector('input[name="q3"]:checked');
  var q4 = document.querySelector('input[name="q4"]:checked');
  var q5 = document.querySelector('input[name="q5"]:checked');

  // Check if all questions are answered
  if (!q1 || !q2 || !q3 || !q4 || !q5) {
    alert("Please answer all the questions before submitting.");
    return;
  }

  // Calculate total score
  var totalScore = parseInt(q1.value) + parseInt(q2.value) + parseInt(q3.value) + parseInt(q4.value) + parseInt(q5.value);

  // Determine the result based on the score
  var title = "";
  var text = "";

  if (totalScore <= 3) {
    title = "Low Stress Level";
    text = "You are doing well! Keep up your healthy habits and continue to balance your studies with rest.";
  } else if (totalScore <= 6) {
    title = "Moderate Stress Level";
    text = "You have some stress. Try to take more breaks, do some exercise, and manage your time better.";
  } else {
    title = "High Stress Level";
    text = "You are feeling very stressed. Please talk to a counselor, teacher, or friend. Remember to ask for help when you need it!";
  }

  // Display the result
  var resultBox = document.getElementById("quizResult");
  var resultTitle = document.getElementById("resultTitle");
  var resultText = document.getElementById("resultText");

  resultTitle.innerHTML = title;
  resultText.innerHTML = "Your score is: " + totalScore + "/10. " + text;
  resultBox.style.display = "block";
}
