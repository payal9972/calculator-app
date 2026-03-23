let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let string = "";

buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        let value = e.target.innerHTML;

        if (value === "=") {
            try {
                string = eval(string);
                display.value = string;
            } catch {
                display.value = "Error";
                string = "";
            }
        }

        else if (value === "AC") {
            string = "";
            display.value = "";
        }

        else if (value === "DEL") {
            string = string.slice(0, -1);
            display.value = string;
        }

        else {
            string += value;
            display.value = string;
        }
    });
});