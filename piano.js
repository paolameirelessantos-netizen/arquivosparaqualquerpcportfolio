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
    osc.type = "sine"; 
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    ganho.gain.setValueAtTime(0.001, audioCtx.currentTime);
    ganho.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + 0.02);
    ganho.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.55);
    osc.connect(ganho);
    ganho.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.6);
}



window.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    const tecla = event.key.toLowerCase();
    if (!notas[tecla]) return;

    tocarNota(notas[tecla].freq);
    atualizarVisual(notas[tecla].freq, notas[tecla].nome);
});