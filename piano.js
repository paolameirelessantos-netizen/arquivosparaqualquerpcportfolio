let audioCtx = null;

const notas = {
    c: { freq: 261.63, nome: "C" }, 
    d: { freq: 293.66, nome: "D" }, 
    e: { freq: 329.63, nome: "E" }, 
    f: { freq: 349.23, nome: "F" }, 
    g: { freq: 392.00, nome: "G" }, 
    a: { freq: 440.00, nome: "A" }, 
    b: { freq: 493.88, nome: "BJ" }  
};

function garantirAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webbkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
}

function tocarNota(freq) {
    garantirAudio();

    const osc = audioCtx.createOscillator();
    const ganho = audioCtx.createGain();

    osc.type = "sine"; // "sine", "square" ou "sawtooth"
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);


    ganho.gain.setValueAtTime(0.001, audioCtx.currentTime);
    ganho.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + 0.02);
    ganho.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.55);

    osc.connect(ganho);
    ganho.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.6);
}

function atualizarVisual(freq, letraMaiuscula) {
    // Normaliza frequência entre ~261Hz (grave) e ~494Hz (agudo) de 0 a 1
    const proporcao = Math.min(Math.max((freq - 260) / (500 - 260), 0), 1);

    // Do azul escuro (grave) para roxo/ciano vibrante (agudo)
    const r = Math.round(12 + proporcao * 180);
    const g = Math.round(24 + proporcao * 220);
    const b = Math.round(65 + proporcao * 190);
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

 

    // Destaca a tecla na tela
    const teclaEl = document.querySelector(`#teclas span[data-nota="${letraMaiuscula}"]`);
    if (teclaEl) {
        teclaEl.classList.add("ativa");
        setTimeout(() => teclaEl.classList.remove("ativa"), 160);
    }
}

window.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    const tecla = event.key.toLowerCase();
    if (!notas[tecla]) return;

    tocarNota(notas[tecla].freq);
    atualizarVisual(notas[tecla].freq, notas[tecla].nome);
});