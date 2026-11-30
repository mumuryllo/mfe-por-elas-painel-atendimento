let sharedAudioContext: AudioContext | null = null;
let currentAudioElement: HTMLAudioElement | null = null;

export async function unlockPanelAudio(): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    if (AudioCtx) {
      if (!sharedAudioContext || sharedAudioContext.state === 'closed') {
        sharedAudioContext = new AudioCtx();
      }
      if (sharedAudioContext.state === 'suspended') {
        await sharedAudioContext.resume();
      }
    }

    return sharedAudioContext?.state === 'running';
  } catch {
    return false;
  }
}

export function playGentleChime(): Promise<void> {
  return new Promise(async (resolve) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        resolve();
        return;
      }

      if (!sharedAudioContext || sharedAudioContext.state === 'closed') {
        sharedAudioContext = new AudioCtx();
      }

      if (sharedAudioContext.state === 'suspended') {
        await sharedAudioContext.resume().catch(() => {});
      }

      if (sharedAudioContext.state !== 'running') {
        resolve();
        return;
      }

      const ctx = sharedAudioContext;
      const now = ctx.currentTime;

      const notes = [
        { freq: 349.23, delay: 0, duration: 1.4 },    // Fá4
        { freq: 440.0, delay: 0.22, duration: 1.5 },  // Lá4
        { freq: 523.25, delay: 0.44, duration: 1.9 }, // Dó5
      ];

      notes.forEach(({ freq, delay, duration }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + delay);

        gain.gain.setValueAtTime(0.0001, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.16, now + delay + 0.09);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + delay);
        osc.stop(now + delay + duration);
      });

      setTimeout(resolve, 1650);
    } catch {
      resolve();
    }
  });
}

function playAudioUrlOnce(url: string, cancelRef: { cancelled: boolean }): Promise<void> {
  return new Promise((resolve) => {
    if (cancelRef.cancelled) {
      resolve();
      return;
    }

    const audio = new Audio(url);
    currentAudioElement = audio;
    audio.volume = 1.0;

    let done = false;
    const cleanup = () => {
      if (done) return;
      done = true;
      clearTimeout(safetyTimer);
      audio.onended = null;
      audio.onerror = null;
      if (currentAudioElement === audio) {
        currentAudioElement = null;
      }
      resolve();
    };

    // Segurança: nunca trava mais que 12s por reprodução
    const safetyTimer = setTimeout(cleanup, 12000);

    audio.onended = cleanup;
    audio.onerror = cleanup;

    audio.play().catch(cleanup);
  });
}

export async function announceClientCall(
  clientName: string,
  serviceName: string,
  cancelRef: { cancelled: boolean }
): Promise<void> {
  if (typeof window === 'undefined') return;

  if (currentAudioElement) {
    currentAudioElement.pause();
    currentAudioElement = null;
  }

  await playGentleChime();
  if (cancelRef.cancelled) return;

  const phrase = `${clientName}! Chegou a sua vez! Por favor, dirija-se ao atendimento de ${serviceName}!`;

  const controller = new AbortController();
  const fetchTimeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: phrase }),
      signal: controller.signal,
    });

    clearTimeout(fetchTimeout);

    if (!response.ok || cancelRef.cancelled) {
      // Se falhar, espera 4s para o modal ainda ficar visível antes de fechar
      await new Promise((r) => setTimeout(r, 4000));
      return;
    }

    const blob = await response.blob();
    const audioUrl = URL.createObjectURL(blob);

    try {
   for (let attempt = 1; attempt <= 3; attempt++) {
        if (cancelRef.cancelled) break;
        await playAudioUrlOnce(audioUrl, cancelRef);

        if (attempt < 3 && !cancelRef.cancelled) {
          await new Promise((r) => setTimeout(r, 950));
        }
      }
    } finally {
      URL.revokeObjectURL(audioUrl);
    }
  } catch (err) {
    clearTimeout(fetchTimeout);
    console.error('Erro na locução do painel:', err);
    await new Promise((r) => setTimeout(r, 4000));
  }
}