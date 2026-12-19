const container = document.getElementById("fizzbuzz-container");
const statusText = document.getElementById("status");
const message = document.getElementById("message");

let playing = false;
let score = 0;
let targetScore = 0;

// GENERATE A RANDOM INTEGER FROM MIN TO MAX (BOTH INCLUSIVE)
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// GENERATE RANDOM VALUES for START, END, FIZZ, AND BUZZ
function randomGenerate() {
    document.getElementById("start").value = 1; // The starting value is always 1
    document.getElementById("end").value = randomInt(30, 100);
    document.getElementById("fizz").value = randomInt(2, 10);
    document.getElementById("buzz").value = randomInt(2, 10);

    // Generate a new field using the updated input values
    generate();
}

// REMOVE ALL CHILD ELEMENTS FROM THE PARENT ELEMENT
function clearParentElement(parent) {
    while (parent.firstChild) {
        parent.removeChild(parent.firstChild);
    }
}

// RESET GAME STATE AND CLEAR THE FIELD
function clearAll() {
    playing = false;
    score = 0;
    targetScore = 0;

    // Remove all generated blocks
    clearParentElement(container);

    statusText.textContent = "Score: 0";
    message.textContent = "";
}


// GENERATE FIZZBUZZ
function generate() {
    const rawStart = document.getElementById("start").value;
    const rawEnd = document.getElementById("end").value;
    const rawFizz = document.getElementById("fizz").value;
    const rawBuzz = document.getElementById("buzz").value;

    // Check for empty input fields
    if (rawStart === "" || rawEnd === "" || rawFizz === "" || rawBuzz === "") {
        message.textContent = "Please fill in all four fields.";
        return false;
    }

    // Convert strings to numbers
    const start = Number(rawStart);
    const end = Number(rawEnd);
    const fizz = Number(rawFizz);
    const buzz = Number(rawBuzz);

    // Limit the allowed range of numbers
    if (start < -10000 || end > 10000) {
        message.textContent = "Please enter values between -10000 and 10000.";
        return false;
    }

    if (!Number.isInteger(start) || !Number.isInteger(end) || !Number.isInteger(fizz) || !Number.isInteger(buzz)) {
        message.textContent = "Please enter four valid integers.";
        return false;
    }

    if (fizz <= 0 || buzz <= 0) {
        message.textContent = "Fizz and Buzz must be bigger than 0.";
        return false;
    }

    if (start > end) {
        message.textContent = "Start must not be bigger than end.";
        return false;
    }

    if (end - start + 1 > 1000) {
        message.textContent = "Please choose a range of 1000 numbers or fewer.";
        return false;
    }

    clearAll();

    for (let i = start; i <= end; i++) {
        const div = document.createElement("div");
        div.id = "myid" + i;

        if (i % fizz === 0 && i % buzz === 0) {
            div.textContent = "FizzBuzz";
            div.classList.add("fizzbuzz");
            
        } else if (i % fizz === 0) {
            div.textContent = "Fizz";
            div.classList.add("fizz");

        } else if (i % buzz === 0) {
            div.textContent = "Buzz";
            div.classList.add("buzz");

        } else {
            div.textContent = i;
            div.classList.add("number");

            // Each safe number has a 30% chance of becoming a target
            if (Math.random() < 0.3) {
                div.classList.add("target");
                targetScore++;
            }
        }

        div.addEventListener("mouseenter", function () {
            touchBlock(div);
        });

        container.appendChild(div);
    }

    statusText.textContent = "Score: 0 / " + targetScore;

    return true;
}

// START GAME
function startGame() {
    playing = false;
    message.textContent = "";

    // Restore collected targets for a new attempt
    const collectedBlocks = container.querySelectorAll(".collected");

    for (let i = 0; i < collectedBlocks.length; i++) {
        collectedBlocks[i].classList.remove("collected");
        collectedBlocks[i].classList.add("target");
    }

    // Check if the field contains any targets
    if (targetScore === 0) {
        message.textContent = "There are no targets! Generate a new field.";
        return;
    }

    // Reset game state
    score = 0;
    playing = true;

    statusText.textContent = "Score: 0 / " + targetScore;

}

// TOUCH BLOCK
function touchBlock(block) {
    if (!playing) {
        return;
    }

    if (block.classList.contains("target")) {
        block.classList.remove("target");
        block.classList.add("collected");

        score++;

        statusText.textContent =
            "Score: " + score + " / " + targetScore;

        if (score >= targetScore) {
            endGame("You win!");
        }

    } else if (!block.classList.contains("number")) {
        endGame("Game over!");

    }
}


// END GAME
function endGame(text) {
    playing = false;
    statusText.textContent = text + " Score: " + score + " / " + targetScore;
}

// MOUSE EVENTS
container.addEventListener("mouseleave", function () {
    if (playing) {
        endGame("You left the board!");
    }
});

// BUTTON EVENTS
document.getElementById("generate-manual").addEventListener("click", generate);
document.getElementById("generate").addEventListener("click", randomGenerate);
document.getElementById("clear").addEventListener("click", clearAll);
document.getElementById("start-game").addEventListener("click", startGame);

generate();