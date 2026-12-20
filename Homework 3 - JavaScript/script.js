// "container" is the game board
const container = document.getElementById("fizzbuzz-container");

// "statusText" is the line with the score and the final result
const statusText = document.getElementById("status");

// "message" is the red line for error messages
const message = document.getElementById("message");

// true only while a game is in progress
let playing = false;
let score = 0;
let targetScore = 0;
let startTime = 0;

// last known mouse position
let mouseX = 0;
let mouseY = 0;

// checks if the mouse is inside the game board
let mouseInside = false;

// requestAnimationFrame() tells the browser when to run checkCollision() again
// It returns an ID, which we save in animationFrame
// We use this ID in cancelAnimationFrame() to stop the next check
let animationFrame;

// GENERATE A RANDOM INTEGER FROM MIN TO MAX (BOTH INCLUSIVE)
// randomInt(2, 10)
// Math.random() gives a number from 0 up to (but not including) 1
// * 9 (the amount of numbers from 2 to 10) -> from 0 up to 8.99...
// Math.floor() rounds down                 -> 0, 1, 2, 3, 4, 5, 6, 7, 8
// + min                                    -> 2, 3, 4, 5, 6, 7, 8, 9, 10
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// GENERATE RANDOM VALUES for START, END, FIZZ, AND BUZZ
function randomGenerate() {
    document.getElementById("start").value = 1; // The starting value is always 1
    document.getElementById("end").value = randomInt(30, 100);
    document.getElementById("fizz").value = randomInt(2, 10);
    document.getElementById("buzz").value = randomInt(2, 10);

    // generate a new field using the updated input values
    generate();
}

// REMOVE ALL CHILD ELEMENTS FROM THE PARENT ELEMENT
function clearParentElement(parent) {
    while (parent.firstChild) {
        parent.removeChild(parent.firstChild);
    }
}

// RESET GAME STATE AND CLEAR THE FIELD
// Called when:
// 1. The Clear All button is clicked (directly)
// 2. The Generate button is clicked (via generate())
// 3. The Random Generate button is clicked (via randomGenerate() and generate())
// 4. The website is loaded (via generate() at the end of script.js)
// Inside generate(), clearAll() is called only after successful input validation.
function clearAll() {
    playing = false;
    mouseInside = false;

    score = 0;
    targetScore = 0;

    // stop the mouse collision checking loop if it is still running
    cancelAnimationFrame(animationFrame);

    // remove the CSS classes that start animations and show the result (colored outline)
    container.classList.remove("playing");
    container.classList.remove("game-over");
    container.classList.remove("game-won");
    
    // remove all generated blocks
    clearParentElement(container);

    statusText.innerText = "Score: 0";
    message.innerText = "";
}


// GENERATE FIZZBUZZ
// Reads the four input fields, checks them and creates one <div> block for each number
// Returns true if the field was created and false if the input is wrong
function generate() {
    const rawStart = document.getElementById("start").value;
    const rawEnd = document.getElementById("end").value;
    const rawFizz = document.getElementById("fizz").value;
    const rawBuzz = document.getElementById("buzz").value;

    // check for empty input fields
    if (rawStart === "" || rawEnd === "" || rawFizz === "" || rawBuzz === "") {
        message.innerText = "Please fill in all four fields.";
        return false;
    }

    // convert strings to numbers
    const start = Number(rawStart);
    const end = Number(rawEnd);
    const fizz = Number(rawFizz);
    const buzz = Number(rawBuzz);

    // limit the allowed range of numbers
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

    // All checks passed
    // Only now we clear the old field, so wrong input does not destroy the field that is already on the screen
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

            // each safe number has a 30% chance of becoming a target
            if (Math.random() < 0.3) {
                div.classList.add("target");
                targetScore++;
            }
        }

        if (!div.classList.contains("number")) {
            // random duration of one animation
            div.style.animationDuration = randomInt(1, 6) + "s";
            div.style.animationDelay = -randomInt(0, 6) + "s";
        }

        container.appendChild(div);
    }

    statusText.innerText = "Score: 0 / " + targetScore;

    return true;
}

// START GAME
// Starts a new round on the CURRENT field (the field is not regenerated)
// so the same field can be played again
function startGame() {
    // Reset everything that could remain from the previous round
    playing = false;
    cancelAnimationFrame(animationFrame);
    container.classList.remove("playing");
    container.classList.remove("game-over");
    container.classList.remove("game-won");
    message.innerText = "";

    // Date.now() is current time in milliseconds. We save it to measure the time of a game round
    startTime = Date.now();

    // restore collected targets for a new attempt
    const collectedBlocks = container.querySelectorAll(".collected");
    
    // (collected blocks become green targets again)
    for (let i = 0; i < collectedBlocks.length; i++) {
        collectedBlocks[i].classList.remove("collected");
        collectedBlocks[i].classList.add("target");
    }

    // check if the field contains any targets. if not, the game cannot be started
    if (targetScore === 0) {
        message.innerText = "There are no targets! Generate a new field.";
        return;
    }

    // reset game state
    score = 0;
    playing = true;
    mouseInside = false;

    statusText.innerText = "Score: 0 / " + targetScore;

    // start CSS animations
    container.classList.add("playing");

    // start mouse collision detection
    checkCollision();
}

// TOUCH BLOCK
// Called when the mouse is over a block. 
// Three cases:
// 1. green target block => collect it, +1 point, check if the player has won
// 2. Fizz / Buzz / FizzBuzz => game over
// 3. grey number or an already collected block => nothing happens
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

// CHECK COLLISIONS BETWEEN THE MOUSE CURSOR AND BLOCKS
// First called by startGame(), then repeated by requestAnimationFrame()
// Repeated checks are needed because the blocks move even if the mouse does not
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
// Stops the game and displays the result 
function endGame(text) {
    playing = false;

    cancelAnimationFrame(animationFrame);
    container.classList.remove("playing");

    if (score >= targetScore) {
        container.classList.add("game-won");
    } else {
        container.classList.add("game-over");
    }

    // calculate game duration in seconds (1 s = 1000 ms)
    const time = (Date.now() - startTime) / 1000;

    statusText.innerText = text + " | Score: " + score + " / " + targetScore + " | Time: " + time.toFixed(1) + " s";
}

// MOUSE EVENTS
// Track the mouse position for checkCollision()

// mouse enters the game board
container.addEventListener("mouseenter", function (event) {
    mouseInside = true;
    mouseX = event.clientX;
    mouseY = event.clientY;
});

// update coordinates when the mouse moves
container.addEventListener("mousemove", function (event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
});

// end the game if the mouse leaves the board during the game
container.addEventListener("mouseleave", function () {
    mouseInside = false;
    if (playing) {
        endGame("You left the board!");
    }
});

// BUTTON CLICKS
document.getElementById("generate-manual").addEventListener("click", generate);
document.getElementById("generate").addEventListener("click", randomGenerate);
document.getElementById("clear").addEventListener("click", clearAll);
document.getElementById("start-game").addEventListener("click", startGame);

// generate the default field when the page loads
generate();