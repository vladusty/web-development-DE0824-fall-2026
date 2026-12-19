const container = document.getElementById("fizzbuzz-container");
const statusText = document.getElementById("status");
const message = document.getElementById("message");

let playing = false;
let score = 0;
let targetScore = 0;
let startTime = 0;

let mouseX = 0;
let mouseY = 0;
let mouseInside = false;

let animationFrame;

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
    mouseInside = false;

    score = 0;
    targetScore = 0;

    cancelAnimationFrame(animationFrame);
    container.classList.remove("playing");
    container.classList.remove("game-over");
    container.classList.remove("game-won");
    
    // Remove all generated blocks
    clearParentElement(container);

    statusText.innerText = "Score: 0";
    message.innerText = "";
}


// GENERATE FIZZBUZZ
function generate() {
    const rawStart = document.getElementById("start").value;
    const rawEnd = document.getElementById("end").value;
    const rawFizz = document.getElementById("fizz").value;
    const rawBuzz = document.getElementById("buzz").value;

    // Check for empty input fields
    if (rawStart === "" || rawEnd === "" || rawFizz === "" || rawBuzz === "") {
        message.innerText = "Please fill in all four fields.";
        return false;
    }

    // Convert strings to numbers
    const start = Number(rawStart);
    const end = Number(rawEnd);
    const fizz = Number(rawFizz);
    const buzz = Number(rawBuzz);

    // Limit the allowed range of numbers
    if (start < -10000 || end > 10000) {
        message.innerText = "Please enter values between -10000 and 10000.";
        return false;
    }

    if (!Number.isInteger(start) || !Number.isInteger(end) || !Number.isInteger(fizz) || !Number.isInteger(buzz)) {
        message.innerText = "Please enter four valid integers.";
        return false;
    }

    if (fizz <= 0 || buzz <= 0) {
        message.innerText = "Fizz and Buzz must be bigger than 0.";
        return false;
    }

    if (start > end) {
        message.innerText = "Start must not be bigger than end.";
        return false;
    }

    if (end - start + 1 > 1000) {
        message.innerText = "Please choose a range of 1000 numbers or fewer.";
        return false;
    }

    clearAll();

    for (let i = start; i <= end; i++) {
        const div = document.createElement("div");
        div.id = "myid" + i;

        if (i % fizz === 0 && i % buzz === 0) {
            div.innerText = "FizzBuzz";
            div.classList.add("fizzbuzz");

        } else if (i % fizz === 0) {
            div.innerText = "Fizz";
            div.classList.add("fizz");

        } else if (i % buzz === 0) {
            div.innerText = "Buzz";
            div.classList.add("buzz");

        } else {
            div.innerText = i;
            div.classList.add("number");

            // Each safe number has a 30% chance of becoming a target
            if (Math.random() < 0.3) {
                div.classList.add("target");
                targetScore++;
            }
        }

        if (!div.classList.contains("number")) {
            // Random duration of one animation
            div.style.animationDuration = randomInt(1, 6) + "s";
            div.style.animationDelay = -randomInt(0, 6) + "s";
        }

        container.appendChild(div);
    }

    statusText.innerText = "Score: 0 / " + targetScore;

    return true;
}

// START GAME
function startGame() {
    playing = false;

    cancelAnimationFrame(animationFrame);
    container.classList.remove("playing");
    container.classList.remove("game-over");
    container.classList.remove("game-won");
    message.innerText = "";

    startTime = Date.now();

    // Restore collected targets for a new attempt
    const collectedBlocks = container.querySelectorAll(".collected");

    for (let i = 0; i < collectedBlocks.length; i++) {
        collectedBlocks[i].classList.remove("collected");
        collectedBlocks[i].classList.add("target");
    }

    // Check if the field contains any targets
    if (targetScore === 0) {
        message.innerText = "There are no targets! Generate a new field.";
        return;
    }

    // Reset game state
    score = 0;
    playing = true;
    mouseInside = false;

    statusText.innerText = "Score: 0 / " + targetScore;

    // Start CSS animations
    container.classList.add("playing");

    // Start collision detection
    checkCollision();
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

        statusText.innerText =
            "Score: " + score + " / " + targetScore;

        if (score >= targetScore) {
            endGame("You win!");
        }

    } else if (!block.classList.contains("number")) {
        endGame("Game over!");

    }
}

// CHECK COLLISIONS
function checkCollision() {
    if (!playing) {
        return;
    }

    if (mouseInside) {
        const block = document.elementFromPoint(
            mouseX,
            mouseY
        );

        if (block && block.parentElement === container) {
            touchBlock(block);
        }
    }

    if (playing) {
        animationFrame = requestAnimationFrame(checkCollision);
    }
}


// END GAME
function endGame(text) {
    playing = false;

    cancelAnimationFrame(animationFrame);
    container.classList.remove("playing");

    if (score >= targetScore) {
        container.classList.add("game-won");
    } else {
        container.classList.add("game-over");
    }

    const time = (Date.now() - startTime) / 1000;

    statusText.innerText = text + " | Score: " + score + " / " + targetScore + " | Time: " + time.toFixed(1) + " s";
}

// MOUSE EVENTS
container.addEventListener("mouseenter", function (event) {
    mouseInside = true;
    mouseX = event.clientX;
    mouseY = event.clientY;
});

container.addEventListener("mousemove", function (event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
});

container.addEventListener("mouseleave", function () {
    mouseInside = false;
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