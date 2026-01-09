    function addTodo() {
            const input = document.getElementById("todoInput");
            const text = input.value.trim();

            if (text === "") return;

            const li = document.createElement("li");
            li.innerHTML = `
                ${text}
                <button onclick="this.parentElement.remove()">X</button>
            `;

            document.getElementById("todoList").appendChild(li);
            input.value = "";
        }

        function openGoogleMaps() {
      window.open(
        "https://maps.google.com/?q=Đại+Học+Duy+Tân+Hòa+Khánh+Nam",
        "_blank"
      );
    }