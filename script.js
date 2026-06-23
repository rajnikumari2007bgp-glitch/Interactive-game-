let score = 0;

const result = document.getElementById("result");
const scoreText = document.getElementById("score");

function checkAnswer(correct) {
    if (correct) {
        score++;
        result.textContent = "Correct Answer!";
    } else {
        result.textContent = "Wrong Answer!";
    }

    scoreText.textContent = "Score: " + score;
}

document.getElementById("a").addEventListener("click", function () {
    checkAnswer(true);
});

document.getElementById("b").addEventListener("click", function () {
    checkAnswer(false);
});

document.getElementById("c").addEventListener("click", function () {
    checkAnswer(false);
});
