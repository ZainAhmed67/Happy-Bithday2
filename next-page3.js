function revealSurprise() {
  const input = document.getElementById("secretInput").value.toLowerCase();
  const content = document.getElementById("surpriseContent");

  if (input === "kharoos") {
    // Hide inputs and heading
    document.querySelector("h1").style.display = "none";
    document.querySelector(".hint").style.display = "none";
    document.getElementById("secretInput").style.display = "none";
    document.querySelector("button").style.display = "none";

    // Show surprise content
    content.style.display = "block";

    // Play video now
    const video = document.getElementById("loveVideo");
    video.play();
  } else {
    alert("Oops! Galat jawab 😅 — try again");
  }
  
}
