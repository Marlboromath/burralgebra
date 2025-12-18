let puntaje = 0;

const respuestasCorrectas = {
  p1: "b",
  p2: "c",
  p3: "b",
  p4: "d",
  p5: "b",
  p6: "c",
  p7: "d",
  p8: "b",
  p9: "a",
  p10: "c"
};

function calcularPuntaje() {
  puntaje = 0;

  for (let i = 1; i <= 10; i++) {
    const p = "p" + i;
    const r = document.querySelector(`input[name="${p}"]:checked`);
    if (r && r.value === respuestasCorrectas[p]) puntaje++;
  }

  document.getElementById("puntaje").textContent = `Puntaje: ${puntaje} / 10`;
}

function mostrarRespuestas() {
  document.querySelectorAll(".pregunta").forEach(p => {
    const id = p.dataset.id;
    const correcta = respuestasCorrectas[id];

    p.querySelectorAll("label").forEach(l => {
      l.classList.remove("correcta", "incorrecta");
      const input = l.querySelector("input");

      if (input.value === correcta) l.classList.add("correcta");
      if (input.checked && input.value !== correcta) l.classList.add("incorrecta");
    });
  });
}

function repetirPrueba() {
  document.querySelectorAll("input[type='radio']").forEach(r => r.checked = false);
  document.querySelectorAll("label").forEach(l => l.classList.remove("correcta", "incorrecta"));
  puntaje = 0;
  document.getElementById("puntaje").textContent = "";
}
