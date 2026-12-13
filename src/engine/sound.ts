const SE_STORAGE_KEY = 'boj_governor_sim_se_enabled_v1';

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  try {
    const v = localStorage.getItem(SE_STORAGE_KEY);
    return v === null ? true : v === '1';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SE_STORAGE_KEY, enabled ? '1' : '0');
  } catch {
    // ignore
  }
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.06,
  delaySec = 0
): void {
  if (!isSoundEnabled()) return;
  const ctx = getCtx();
  if (!ctx) return;

  const start = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + durationSec + 0.02);
}

/** ボタン選択時の控えめなクリック音 */
export function playSelectSe(): void {
  playTone(520, 0.045, 'triangle', 0.035);
}

/** 決定会合採決時の重厚なスタンプ・議長槌サウンド */
export function playDecisionSe(): void {
  playTone(180, 0.08, 'triangle', 0.08, 0);
  playTone(360, 0.09, 'sine', 0.05, 0.04);
}

/** 速報・歴史分岐イベント発生時のテレタイプ2音チャイム */
export function playEventAlertSe(): void {
  playTone(660, 0.11, 'sine', 0.06, 0);
  playTone(880, 0.16, 'sine', 0.06, 0.09);
}

/** 任期満了／途中退陣時の通知表スタンプ音 */
export function playResultSe(isCleared: boolean): void {
  if (isCleared) {
    playTone(523.25, 0.16, 'triangle', 0.06, 0);
    playTone(659.25, 0.18, 'triangle', 0.06, 0.11);
    playTone(783.99, 0.32, 'triangle', 0.07, 0.22);
  } else {
    playTone(260, 0.2, 'sawtooth', 0.04, 0);
    playTone(196, 0.35, 'sawtooth', 0.045, 0.16);
  }
}
