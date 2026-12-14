const container = document.getElementById("fizzbuzz-container");

function generate() {
    const fizz = 3;
    const buzz = 5;

    for (let i = 1; i <= 100; i++) {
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
}

generate();