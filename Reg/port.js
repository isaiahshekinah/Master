let input = document.getElementById("colorInput");
        let button = document.getElementById("btn");

        button.addEventListener("click", function() {

            let color = input.value;

            document.body.style.backgroundColor = color;

        });