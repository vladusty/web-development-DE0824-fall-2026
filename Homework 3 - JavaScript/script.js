const container = document.getElementById("fizzbuzz-container");
const message = document.getElementById("message");

// RANDOM NUMBER
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


// RANDOM GENERATION
function randomGenerate() {
    document.getElementById("start").value = 1;
    document.getElementById("end").value = randomInt(30, 100);
    document.getElementById("fizz").value = randomInt(2, 10);
    document.getElementById("buzz").value = randomInt(2, 10);
    generate();
}

function clearParentElement(parent) {
    while (parent.firstChild) {
        parent.removeChild(parent.firstChild);
    }
}

function clearAll() {
    clearParentElement(container);
    message.textContent = "";
}

function generate() {
    const start = document.getElementById("start").valueAsNumber;
    const end   = document.getElementById("end").valueAsNumber;
    const fizz  = document.getElementById("fizz").valueAsNumber;
    const buzz  = document.getElementById("buzz").valueAsNumber;

    message.textContent = "";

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


        }

        container.appendChild(div);
    }

    return true;
}

document.getElementById("generate-manual").addEventListener("click", generate);
document.getElementById("generate").addEventListener("click", randomGenerate);
document.getElementById("clear").addEventListener("click", clearAll);

generate();
