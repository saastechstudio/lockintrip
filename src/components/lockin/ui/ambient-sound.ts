/**
 * Nappe sonore générée en direct (Web Audio) : aucune piste à télécharger.
 * Un accord grave en quinte, un souffle filtré et une pulsation lente — « musique visuelle » audible.
 * Ne démarre que sur action de l'utilisateur.
 */
export function createAmbient() {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0;
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 900;
  lowpass.connect(master).connect(ctx.destination);

  const voices = [55, 82.41, 110, 164.81].map((f, i) => {
    const o = ctx.createOscillator();
    o.type = i % 2 ? "triangle" : "sine";
    o.frequency.value = f;
    o.detune.value = (i - 1.5) * 4;
    const g = ctx.createGain();
    g.gain.value = 0.11 / (i + 1);
    o.connect(g).connect(lowpass);
    o.start();
    return o;
  });

  // Souffle : bruit blanc filtré, comme le vent d'un grand espace.
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 420;
  band.Q.value = 0.6;
  const ng = ctx.createGain();
  ng.gain.value = 0.025;
  noise.connect(band).connect(ng).connect(lowpass);
  noise.start();

  // Pulsation lente du filtre : la respiration de la nappe.
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.08;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 380;
  lfo.connect(lfoGain).connect(lowpass.frequency);
  lfo.start();

  return {
    fadeTo(v: number) {
      if (ctx.state === "suspended") void ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(v, ctx.currentTime, 0.6);
    },
    dispose() {
      voices.forEach((o) => o.stop());
      noise.stop();
      lfo.stop();
      void ctx.close();
    },
  };
}
