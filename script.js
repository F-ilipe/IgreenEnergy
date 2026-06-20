// Selecionando o vídeo e o botão de play
const playButton = document.getElementById("playButton");
const video = document.getElementById("videoApresentacao");

// Função para iniciar o vídeo
playButton.addEventListener("click", function () {
  // Mostrar o vídeo e esconder o botão de play
  video.style.display = "block"; // Tornar o vídeo visível
  playButton.style.display = "none"; // Esconder o botão de play

  // Adicionar os controles ao vídeo
  video.setAttribute("controls", "true");

  // Iniciar a reprodução do vídeo
  video.play();
});
