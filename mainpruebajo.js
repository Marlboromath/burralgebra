// Puntaje global
let puntaje = 0;

// Respuestas correctas
const respuestasCorrectas = {
    p1: "b",
    p2: "b",
    p3: "a",
    p4: "a",
    p5: "a",
    p6: "a",
    p7: "a",
    p8: "a",
    p9: "b",
    p10: "a"
};

// === CALCULAR PUNTAJE ===
function calcularPuntaje() {
    puntaje = 0;

    for (let i = 1; i <= 10; i++) {
        const pregunta = "p" + i;
        const seleccionada = document.querySelector(`input[name="${pregunta}"]:checked`);

        if (seleccionada && seleccionada.value === respuestasCorrectas[pregunta]) {
            puntaje++;
        }
    }

    document.getElementById("puntaje").textContent = `Puntaje: ${puntaje} / 10`;
}

// === MOSTRAR RESPUESTAS CORRECTAS ===
function mostrarRespuestas() {
    document.querySelectorAll(".pregunta").forEach(pregunta => {

        const id = pregunta.dataset.id;
        const correcta = respuestasCorrectas[id];

        pregunta.querySelectorAll("label").forEach(label => {
            label.classList.remove("correcta", "incorrecta");

            const input = label.querySelector("input");

            // Correcta → verde
            if (input.value === correcta) {
                label.classList.add("correcta");
            }

            // Incorrecta seleccionada → rojo
            if (input.checked && input.value !== correcta) {
                label.classList.add("incorrecta");
            }
        });
    });

    document.getElementById("puntaje").textContent = `Puntaje: ${puntaje} / 10`;
}

// === REPETIR ===
function repetirPrueba() {
    document.querySelectorAll("input[type='radio']").forEach(r => (r.checked = false));
    document.querySelectorAll("label").forEach(l => l.classList.remove("correcta", "incorrecta"));
    puntaje = 0;
    document.getElementById("puntaje").textContent = "";
}
