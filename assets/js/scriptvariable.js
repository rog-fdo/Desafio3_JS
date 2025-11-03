let colorActual = "white";

const keyDiv = document.getElementById("key");
const createdContainer = document.getElementById("creadoContainer");

document.addEventListener("keydown", function (event) {
  const k = event.key.toLowerCase();

  // Cambiar color del div #key
  if (k === "a") {
    currentKeyColor = "pink";
    keyDiv.style.backgroundColor = currentKeyColor;
  } else if (k === "s") {
    currentKeyColor = "orange";
    keyDiv.style.backgroundColor = currentKeyColor;
  } else if (k === "d") {
    currentKeyColor = "skyblue";
    keyDiv.style.backgroundColor = currentKeyColor;

    // Crear nuevos divs con q / w / e
  } else if (k === "q") {
    createColorBox("purple");
  } else if (k === "w") {
    createColorBox("gray");
  } else if (k === "e") {
    createColorBox("saddlebrown"); // café
  }
});

function createColorBox(color) {
  const div = document.createElement("div");
  div.className = "box";
  div.style.backgroundColor = color;
  div.textContent = color;
  createdContainer.appendChild(div);
}
