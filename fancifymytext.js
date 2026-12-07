function biggerButton() {
    alert("Hello, world!");
    document.getElementById("text-area").style.fontSize = "24pt";
}

function fancify() {
    var text = document.getElementById("text-area");

    if (document.getElementById("fancy-shmancy").checked) {
        alert("FancyShmancy");
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
  } else {
        alert("BoringBetty");
        text.style.fontWeight = "normal";
        text.style.color = "black";
        text.style.textDecoration = "none";
  }
}

function moo() {
    var text = document.getElementById("text-area");
    var sentences = text.value.toUpperCase().split(".");

    for (var i = 0; i < sentences.length - 1; i++) {
        var words = sentences[i].split(" ");
        words[words.length - 1] += "-Moo";
        sentences[i] = words.join(" ");
    }
    text.value = sentences.join(".");
}