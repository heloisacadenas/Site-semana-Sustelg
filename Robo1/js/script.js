const robo = document.querySelector(".robo");
const obstaculo_terra = document.querySelector(".obstaculo_terra");
const obstaculo_terra2 = document.querySelector(".obstaculo_terra2");
const obstaculo_terra2_1 = document.querySelector(".obstaculo_terra2_1");
const obstaculo_terra2_2 = document.querySelector(".obstaculo_terra2_2");
const obstaculo_terra2_3 = document.querySelector(".obstaculo_terra2_3");
const obstaculo_terra2_4 = document.querySelector(".obstaculo_terra2_4");
const obstaculo_terra2_5 = document.querySelector(".obstaculo_terra2_5");
const obstaculo_terra3 = document.querySelector(".obstaculo_terra3");
const obstaculo_terra3_1 = document.querySelector(".obstaculo_terra3_1");
const obstaculo_terra3_2 = document.querySelector(".obstaculo_terra3_2");
const obstaculo_terra3_3 = document.querySelector(".obstaculo_terra3_3");

const drone = document.querySelector(".drone");
const drone2 = document.querySelector(".drone2");
const drone2_1 = document.querySelector(".drone2_1");
const drone2_2 = document.querySelector(".drone2_2");
const drone2_3 = document.querySelector(".drone2_3");
const drone2_4 = document.querySelector(".drone2_4");
const drone2_5 = document.querySelector(".drone2_5");
const drone3 = document.querySelector(".drone3");
const drone3_1 = document.querySelector(".drone3_1");
const drone3_2 = document.querySelector(".drone3_2");
const drone3_3 = document.querySelector(".drone3_3");

const cenario = document.querySelector(".cenario");
const cenario2 = document.querySelector(".cenario2");
const cenario3 = document.querySelector(".cenario3");

const audio = document.querySelector("audio");
const audio2 = document.querySelector("audios");

const button = document.querySelector("button");
button.addEventListener("click", function () {
  audio.play();
  button.style.display = "none";
});

function começa() {
  robo.src = "img/Andar_do_elemento.gif";
  const stop = setInterval(() => {
    let placar = document.getElementById("placar").innerHTML;
    placar++;
    document.getElementById("placar").innerHTML = placar;
  }, 1000);

  obstaculo_terra.style.animation = "obstaculos-terra-animation 4s  5";
  obstaculo_terra2.style.animation = "obstaculos-terra-animation2 45s";
  obstaculo_terra2_1.style.animation = "obstaculos-terra-animation21 45s";
  obstaculo_terra2_2.style.animation = "obstaculos-terra-animation22 45s";
  obstaculo_terra2_3.style.animation = "obstaculos-terra-animation23 45s";
  obstaculo_terra2_4.style.animation = "obstaculos-terra-animation24 45s";
  obstaculo_terra2_5.style.animation = "obstaculos-terra-animation25 45s";
  obstaculo_terra3.style.animation = "obstaculos-terra-animation3 45s";
  obstaculo_terra3_1.style.animation = "obstaculos-terra-animation3_1 45s";
  obstaculo_terra3_2.style.animation = "obstaculos-terra-animation3_2 45s";
  obstaculo_terra3_3.style.animation = "obstaculos-terra-animation3_3 45s";

  drone.style.animation = "drone-animation 3s  5";
  drone2.style.animation = "drone-animation2 45s";
  drone2_1.style.animation = "drone-animation2_1 45s";
  drone2_2.style.animation = "drone-animation2_2 45s";
  drone2_3.style.animation = "drone-animation2_3 45s";
  drone2_4.style.animation = "drone-animation2_4 45s";
  drone2_5.style.animation = "drone-animation2_5 45s";
  drone3.style.animation = "drone-animation2 45s";
  drone3_1.style.animation = "drone-animation3_1 45s";
  drone3_2.style.animation = "drone-animation3_2 45s";
  drone3_3.style.animation = "drone-animation3_3 45s";

  cenario.style.animation = "cenario-animation 50s infinite linear";
  cenario2.style.animation = "cenario2-animation 50s infinite linear";
  cenario3.style.animation = "cenario3-animation 50s infinite linear";

  function jump() {
    robo.classList.add("jump");
    setTimeout(() => {
      robo.classList.remove("jump");
    }, 500);
  }
  function pula() {
    var codigo = window.event.keyCode;
    if (codigo == 38 || codigo == 87 || codigo == 32) {
      jump();
    }
    if (codigo == 40 || codigo == 83 || codigo == 16) {
      robo.src = "img/Abaixar_do_elemento.gif";
      setTimeout(() => {
        robo.src = "img/Andar_do_elemento.gif";
      }, 500);
    }
  }

  document.onkeydown = pula;

  const loop = setInterval(() => {
    const obstaculoTerraPosition = obstaculo_terra.offsetLeft;
    const obstaculoTerraPosition2 = obstaculo_terra2.offsetLeft;
    const obstaculoTerraPosition2_1 = obstaculo_terra2_1.offsetLeft;
    const obstaculoTerraPosition2_2 = obstaculo_terra2_2.offsetLeft;
    const obstaculoTerraPosition2_3 = obstaculo_terra2_3.offsetLeft;
    const obstaculoTerraPosition2_4 = obstaculo_terra2_4.offsetLeft;
    const obstaculoTerraPosition2_5 = obstaculo_terra2_5.offsetLeft;
    const obstaculoTerraPosition3 = obstaculo_terra3.offsetLeft;
    const obstaculoTerraPosition3_1 = obstaculo_terra3_1.offsetLeft;
    const obstaculoTerraPosition3_2 = obstaculo_terra3_2.offsetLeft;
    const obstaculoTerraPosition3_3 = obstaculo_terra3_3.offsetLeft;

    const dronePosition = drone.offsetLeft;
    const dronePosition2 = drone2.offsetLeft;
    const dronePosition2_1 = drone2_1.offsetLeft;
    const dronePosition2_2 = drone2_2.offsetLeft;
    const dronePosition2_3 = drone2_3.offsetLeft;
    const dronePosition2_4 = drone2_4.offsetLeft;
    const dronePosition2_5 = drone2_5.offsetLeft;
    const dronePosition3 = drone3.offsetLeft;
    const dronePosition3_1 = drone3_1.offsetLeft;
    const dronePosition3_2 = drone3_2.offsetLeft;
    const dronePosition3_3 = drone3_3.offsetLeft;

    const cenarioPosition = cenario.offsetLeft;
    const cenarioPosition2 = cenario2.offsetLeft;
    const cenarioPosition3 = cenario3.offsetLeft;

    const roboPosition = window.getComputedStyle(robo).bottom.replace("px", "");

    if (
      (obstaculoTerraPosition <= 110 &&
        obstaculoTerraPosition > 0 &&
        roboPosition < 160) ||
      (obstaculoTerraPosition2 <= 110 &&
        obstaculoTerraPosition2 > 0 &&
        roboPosition < 160) ||
      (obstaculoTerraPosition2_1 <= 110 &&
        obstaculoTerraPosition2_1 > 0 &&
        roboPosition < 160) ||
      (obstaculoTerraPosition2_2 <= 110 &&
        obstaculoTerraPosition2_2 > 0 &&
        roboPosition < 160) ||
      (obstaculoTerraPosition2_3 <= 110 &&
        obstaculoTerraPosition2_3 > 0 &&
        roboPosition < 160) ||
      (obstaculoTerraPosition2_4 <= 110 &&
        obstaculoTerraPosition2_4 > 0 &&
        roboPosition < 160) ||
      (obstaculoTerraPosition2_5 <= 110 &&
        obstaculoTerraPosition2_5 > 0 &&
        roboPosition < 160) ||
      (obstaculoTerraPosition3 <= 110 &&
        obstaculoTerraPosition3 > 0 &&
        roboPosition < 160) ||
      (obstaculoTerraPosition3_1 <= 110 &&
        obstaculoTerraPosition3_1 > 0 &&
        roboPosition < 160) ||
      (obstaculoTerraPosition3_2 <= 110 &&
        obstaculoTerraPosition3_2 > 0 &&
        roboPosition < 160) ||
      (obstaculoTerraPosition3_3 <= 110 &&
        obstaculoTerraPosition3_3 > 0 &&
        roboPosition < 160)
    ) {
      clearInterval(stop);
      audio.pause();
      new Audio("./img/morte.mp4").play();

      obstaculo_terra.style.animation = "none";
      obstaculo_terra.style.left = `${obstaculoTerraPosition}px`;

      obstaculo_terra2.style.animation = "none";
      obstaculo_terra2.style.left = `${obstaculoTerraPosition2}px`;

      obstaculo_terra2_1.style.animation = "none";
      obstaculo_terra2_1.style.left = `${obstaculoTerraPosition2_1}px`;

      obstaculo_terra2_2.style.animation = "none";
      obstaculo_terra2_2.style.left = `${obstaculoTerraPosition2_2}px`;

      obstaculo_terra2_3.style.animation = "none";
      obstaculo_terra2_3.style.left = `${obstaculoTerraPosition2_3}px`;

      obstaculo_terra2_4.style.animation = "none";
      obstaculo_terra2_4.style.left = `${obstaculoTerraPosition2_4}px`;

      obstaculo_terra2_5.style.animation = "none";
      obstaculo_terra2_5.style.left = `${obstaculoTerraPosition2_5}px`;

      obstaculo_terra3.style.animation = "none";
      obstaculo_terra3.style.left = `${obstaculoTerraPosition3}px`;

      obstaculo_terra3_1.style.animation = "none";
      obstaculo_terra3_1.style.left = `${obstaculoTerraPosition3_1}px`;

      obstaculo_terra3_2.style.animation = "none";
      obstaculo_terra3_2.style.left = `${obstaculoTerraPosition3_2}px`;

      obstaculo_terra3_3.style.animation = "none";
      obstaculo_terra3_3.style.left = `${obstaculoTerraPosition3_3}px`;

      cenario.style.animation = "none";
      cenario.style.left = `${cenarioPosition}px`;

      cenario2.style.animation = "none";
      cenario2.style.left = `${cenarioPosition2}px`;

      cenario3.style.animation = "none";
      cenario3.style.left = `${cenarioPosition3}px`;

      robo.style.animation = "none";
      robo.style.bottom = `${roboPosition}px`;

      robo.src = "img/morto.png";
      robo.style.width = "300px";
      robo.style.top = "300px";
      robo.style.left = "-100px";

      drone.style.animation = "none";
      drone.style.left = `${dronePosition}px`;

      drone2.style.animation = "none";
      drone2.style.left = `${dronePosition2}px`;

      drone2_1.style.animation = "none";
      drone2_1.style.left = `${dronePosition2_1}px`;

      drone2_2.style.animation = "none";
      drone2_2.style.left = `${dronePosition2_2}px`;

      drone2_3.style.animation = "none";
      drone2_3.style.left = `${dronePosition2_3}px`;

      drone2_4.style.animation = "none";
      drone2_4.style.left = `${dronePosition2_4}px`;

      drone2_5.style.animation = "none";
      drone2_5.style.left = `${dronePosition2_5}px`;

      drone3.style.animation = "none";
      drone3.style.left = `${dronePosition3}px`;

      drone3_1.style.animation = "none";
      drone3_1.style.left = `${dronePosition3_1}px`;

      drone3_2.style.animation = "none";
      drone3_2.style.left = `${dronePosition3_2}px`;

      drone3_3.style.animation = "none";
      drone3_3.style.left = `${dronePosition3_3}px`;

      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Você perdeu!",
      });
      clearInterval(loop);
    }

    const roboPosition2 = window.getComputedStyle(robo).top.replace("px", "");

    if (
      (dronePosition <= 80 && dronePosition > 0 && roboPosition2 < 350) ||
      (dronePosition2 <= 80 && dronePosition2 > 0 && roboPosition2 < 350) ||
      (dronePosition2_1 <= 80 && dronePosition2_1 > 0 && roboPosition2 < 350) ||
      (dronePosition2_2 <= 80 && dronePosition2_2 > 0 && roboPosition2 < 350) ||
      (dronePosition2_3 <= 80 && dronePosition2_3 > 0 && roboPosition2 < 350) ||
      (dronePosition2_4 <= 80 && dronePosition2_4 > 0 && roboPosition2 < 350) ||
      (dronePosition2_5 <= 80 && dronePosition2_5 > 0 && roboPosition2 < 350) ||
      (dronePosition3 <= 80 && dronePosition3 > 0 && roboPosition2 < 350) ||
      (dronePosition3_1 <= 80 && dronePosition3_1 > 0 && roboPosition2 < 350) ||
      (dronePosition3_2 <= 80 && dronePosition3_2 > 0 && roboPosition2 < 350) ||
      (dronePosition3_3 <= 80 && dronePosition3_3 > 0 && roboPosition2 < 350)
    ) {
      clearInterval(stop);
      audio.pause();
      new Audio("./img/morte.mp4").play();
      obstaculo_terra.style.animation = "none";
      obstaculo_terra.style.left = `${obstaculoTerraPosition}px`;

      obstaculo_terra2.style.animation = "none";
      obstaculo_terra2.style.left = `${obstaculoTerraPosition2}px`;

      obstaculo_terra2_1.style.animation = "none";
      obstaculo_terra2_1.style.left = `${obstaculoTerraPosition2_1}px`;

      obstaculo_terra2_2.style.animation = "none";
      obstaculo_terra2_2.style.left = `${obstaculoTerraPosition2_2}px`;

      obstaculo_terra2_3.style.animation = "none";
      obstaculo_terra2_3.style.left = `${obstaculoTerraPosition2_3}px`;

      obstaculo_terra2_4.style.animation = "none";
      obstaculo_terra2_4.style.left = `${obstaculoTerraPosition2_4}px`;

      obstaculo_terra2_5.style.animation = "none";
      obstaculo_terra2_5.style.left = `${obstaculoTerraPosition2_5}px`;

      obstaculo_terra3.style.animation = "none";
      obstaculo_terra3.style.left = `${obstaculoTerraPosition3}px`;

      obstaculo_terra3_1.style.animation = "none";
      obstaculo_terra3_1.style.left = `${obstaculoTerraPosition3_1}px`;

      obstaculo_terra3_2.style.animation = "none";
      obstaculo_terra3_2.style.left = `${obstaculoTerraPosition3_2}px`;

      obstaculo_terra3_3.style.animation = "none";
      obstaculo_terra3_3.style.left = `${obstaculoTerraPosition3_3}px`;

      obstaculo_terra2.style.animation = "none";
      obstaculo_terra2.style.left = `${obstaculoTerraPosition2}px`;

      cenario.style.animation = "none";
      cenario.style.left = `${cenarioPosition}px`;

      cenario2.style.animation = "none";
      cenario2.style.left = `${cenarioPosition2}px`;

      cenario3.style.animation = "none";
      cenario3.style.left = `${cenarioPosition3}px`;

      robo.style.animation = "none";
      robo.style.bottom = `${roboPosition}px`;

      robo.src = "img/morto.png";
      robo.style.width = "300px";
      robo.style.top = "300px";
      robo.style.left = "-100px";

      drone.style.animation = "none";
      drone.style.left = `${dronePosition}px`;

      drone2.style.animation = "none";
      drone2.style.left = `${dronePosition2}px`;

      drone2_1.style.animation = "none";
      drone2_1.style.left = `${dronePosition2_1}px`;

      drone2_2.style.animation = "none";
      drone2_2.style.left = `${dronePosition2_2}px`;

      drone2_3.style.animation = "none";
      drone2_3.style.left = `${dronePosition2_3}px`;

      drone2_4.style.animation = "none";
      drone2_4.style.left = `${dronePosition2_4}px`;

      drone2_5.style.animation = "none";
      drone2_5.style.left = `${dronePosition2_5}px`;

      drone3.style.animation = "none";
      drone3.style.left = `${dronePosition3}px`;

      drone3_1.style.animation = "none";
      drone3_1.style.left = `${dronePosition3_1}px`;

      drone3_2.style.animation = "none";
      drone3_2.style.left = `${dronePosition3_2}px`;

      drone3_3.style.animation = "none";
      drone3_3.style.left = `${dronePosition3_3}px`;

      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Você perdeu!",
      });
      clearInterval(loop);
    }
  }, 10);
}
