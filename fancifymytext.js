function makeBigger() {
  document.getElementById("textBox").style.fontSize = "24pt";
}

function changeStyle() {
  let textBox = document.getElementById("textBox");
  let fancy = document.getElementById("fancy");

  if (fancy.checked) {
    textBox.style.fontWeight = "bold";
    textBox.style.color = "blue";
    textBox.style.textDecoration = "underline";
  } else {
    textBox.style.fontWeight = "normal";
    textBox.style.color = "black";
    textBox.style.textDecoration = "none";
  }
}

function mooText() {
  let textBox = document.getElementById("textBox");

  let text = textBox.value.toUpperCase();

  let sentences = text.split(".");

  for (let i = 0; i < sentences.length - 1; i++) {
    sentences[i] = sentences[i] + "-Moo";
  }

  textBox.value = sentences.join(".");
}
