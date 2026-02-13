function start() {
  document.querySelector(".hero").style.display = "none";
  document.querySelector(".content").classList.remove("hidden");

  const music = document.getElementById("music");
  music.volume = 0.4;
  music.play();
}

function love() {
  const text = document.getElementById("response");
  text.innerHTML = "aku usahakan yang terbaik ya? tapi bantu aku&#128525;";
}
