import { SITE_CONFIG } from '../config/siteConfig';
import { BACKGROUNDS } from '../data/backgrounds';
import { SCENARIOS } from '../data/scenarios';
import { EvaluationResult, GameState } from '../types/game';

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 4
): number {
  const chars = Array.from(text);
  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < chars.length; i++) {
    const testLine = line + chars[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line.length > 0) {
      lineCount++;
      if (lineCount >= maxLines) {
        ctx.fillText(line.slice(0, -1) + '…', x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = chars[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export function generateShareCardDataUrl(
  state: GameState,
  evaluation: EvaluationResult
): string {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const cfg = SCENARIOS[state.scenarioId];
  const bg = BACKGROUNDS[state.backgroundId];
  const bs = state.balanceSheet;

  // Background paper
  ctx.fillStyle = '#F6F5F0';
  ctx.fillRect(0, 0, 1080, 1080);

  // Outer & Inner official document border
  ctx.strokeStyle = '#0F2342';
  ctx.lineWidth = 8;
  ctx.strokeRect(28, 28, 1024, 1024);
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, 996, 996);

  // Header bar (42..154): 号外・新聞1面見出しを最上段に配置
  ctx.fillStyle = '#0F2342';
  ctx.fillRect(42, 42, 996, 118);

  ctx.fillStyle = '#C53030';
  ctx.fillRect(76, 60, 128, 30);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 18px "Noto Sans JP", sans-serif';
  ctx.fillText('新聞1面 号外', 86, 82);

  ctx.fillStyle = '#F6E08C';
  ctx.font = 'bold 20px "Noto Sans JP", sans-serif';
  ctx.fillText(
    `${cfg.shortTitle}｜${state.governorName} 総裁`,
    220,
    82,
    780
  );

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 29px "Shippori Mincho", "Noto Serif JP", serif';
  ctx.fillText(evaluation.extraHeadline, 76, 136, 928);

  // Scenario & Background pill (172..216)
  ctx.fillStyle = '#E8E5DC';
  ctx.fillRect(76, 172, 680, 44);
  ctx.fillStyle = '#0F2342';
  ctx.font = 'bold 18.5px "Noto Sans JP", sans-serif';
  ctx.fillText(
    `タイプ:${bg.name.replace(/^[^\s]+\s/, '')} ｜ 在任:第${state.turn}/${state.maxTurns}回会合(5年)`,
    92,
    201,
    648
  );

  // Title (二つ名: 256..390)
  ctx.fillStyle = '#555E6B';
  ctx.font = 'bold 21px "Noto Sans JP", sans-serif';
  ctx.fillText('【歴史的評価・二つ名】', 76, 256);

  ctx.fillStyle = '#0F2342';
  ctx.font = 'bold 38px "Shippori Mincho", "Noto Serif JP", serif';
  drawWrappedText(ctx, `「${evaluation.titleName}」`, 76, 304, 670, 46, 2);

  // Red Stamp Rank (S~F) centered at (904, 278)
  ctx.save();
  ctx.translate(904, 278);
  ctx.rotate(-0.08);
  const stampColor =
    evaluation.rank === 'S'
      ? '#C53030'
      : evaluation.rank === 'A'
      ? '#B7791F'
      : evaluation.rank === 'F'
      ? '#4A5568'
      : '#1E6B52';
  ctx.strokeStyle = stampColor;
  ctx.lineWidth = 8;
  ctx.strokeRect(-80, -80, 160, 160);
  ctx.lineWidth = 3;
  ctx.strokeRect(-70, -70, 140, 140);

  ctx.fillStyle = stampColor;
  ctx.font = 'bold 21px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('歴史評価', 0, -38);

  ctx.font = 'bold 96px "Shippori Mincho", "Noto Serif JP", serif';
  ctx.fillText(evaluation.rank, 0, 52);
  ctx.restore();
  ctx.textAlign = 'left';

  // 4 Key Indicators Grid (402..506)
  const metrics = [
    {
      label: '金利 / 長期金利',
      value: `${state.jpRate.toFixed(2)}% / ${state.jgb10y.toFixed(2)}%`,
      small: true,
    },
    { label: '最終1ドル', value: `${state.usdJpy.toFixed(1)}円`, small: false },
    {
      label: '最終株価',
      value: `${Math.round(state.nikkei).toLocaleString()}円`,
      small: false,
    },
    {
      label: '物価 / 景気成長',
      value: `${state.cpi >= 0 ? '+' : ''}${state.cpi.toFixed(1)}% / ${state.realGdp >= 0 ? '+' : ''}${state.realGdp.toFixed(1)}%`,
      small: true,
    },
  ];

  metrics.forEach((m, idx) => {
    const bx = 76 + idx * 234;
    const by = 402;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(bx, by, 222, 104);
    ctx.strokeStyle = '#CBD5E0';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, 222, 104);

    ctx.fillStyle = '#4A5568';
    ctx.font = 'bold 18px "Noto Sans JP", sans-serif';
    ctx.fillText(m.label, bx + 15, by + 34);

    ctx.fillStyle = '#0F2342';
    ctx.font = m.small
      ? 'bold 22px "Noto Sans JP", monospace'
      : 'bold 30px "Noto Sans JP", monospace';
    ctx.fillText(m.value, bx + 15, by + 80, 192);
  });

  // NEW: 2-Column Strip for International Competitiveness & BOJ Balance Sheet (520..612)
  const rankDiff = state.initialWorldRank - state.worldRank;
  const rankDiffText =
    rankDiff > 0
      ? `+${rankDiff}改善!`
      : rankDiff < 0
      ? `${rankDiff}後退`
      : '維持';

  // Left Box: International Competitiveness
  ctx.fillStyle = '#EEF7F4';
  ctx.fillRect(76, 520, 456, 92);
  ctx.strokeStyle = '#B7D9CE';
  ctx.lineWidth = 2;
  ctx.strokeRect(76, 520, 456, 92);

  ctx.fillStyle = '#1E6B52';
  ctx.font = 'bold 17px "Noto Sans JP", sans-serif';
  ctx.fillText('【国際競争力への寄与・国際信認】', 94, 548);

  ctx.fillStyle = '#0F2342';
  ctx.font = 'bold 19px "Noto Sans JP", sans-serif';
  ctx.fillText(
    `世界${state.initialWorldRank}位→${state.worldRank}位(${rankDiffText}) / 信認 ${state.globalCredibility}`,
    94,
    588,
    420
  );

  // Right Box: BOJ Balance Sheet Landing
  ctx.fillStyle = '#F7F8FA';
  ctx.fillRect(548, 520, 456, 92);
  ctx.strokeStyle = '#CBD5E0';
  ctx.lineWidth = 2;
  ctx.strokeRect(548, 520, 456, 92);

  ctx.fillStyle = '#0F2342';
  ctx.font = 'bold 17px "Noto Sans JP", sans-serif';
  ctx.fillText('【日銀財務・バランスシート着地】', 566, 548);

  const etfShort =
    bs.etfBookTrillion > 0 || bs.etfUnrealizedTrillion !== 0
      ? `ETF含み${bs.etfUnrealizedTrillion >= 0 ? '+' : ''}${bs.etfUnrealizedTrillion.toFixed(1)}兆`
      : 'ETFなし';
  const jgbShort = `国債${bs.jgbUnrealizedTrillion >= 0 ? '+' : ''}${bs.jgbUnrealizedTrillion.toFixed(1)}兆`;
  const fbShort = `外債${bs.foreignBondTrillion.toFixed(0)}兆`;

  ctx.fillStyle = '#0F2342';
  ctx.font = 'bold 18.5px "Noto Sans JP", sans-serif';
  ctx.fillText(`${etfShort} / ${jgbShort} / ${fbShort}`, 566, 588, 420);

  // Mini Trend Chart Box (626..788)
  const chartX = 76;
  const chartY = 626;
  const chartW = 928;
  const chartH = 162;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(chartX, chartY, chartW, chartH);
  ctx.strokeStyle = '#CBD5E0';
  ctx.lineWidth = 2;
  ctx.strokeRect(chartX, chartY, chartW, chartH);

  ctx.fillStyle = '#4A5568';
  ctx.font = 'bold 19px "Noto Sans JP", sans-serif';
  ctx.fillText(
    '任期中の相場推移（紺：日経平均 ／ 緑：ドル円）',
    chartX + 20,
    chartY + 28
  );

  if (state.history.length >= 2) {
    const plotX = chartX + 24;
    const plotY = chartY + 42;
    const plotW = chartW - 48;
    const plotH = chartH - 58;

    const nikkeis = state.history.map((h) => h.nikkei);
    const minN = Math.min(...nikkeis) * 0.96;
    const maxN = Math.max(...nikkeis) * 1.04 || 1;

    const fxs = state.history.map((h) => h.usdJpy);
    const minF = Math.min(...fxs) - 3;
    const maxF = Math.max(...fxs) + 3 || 1;

    ctx.beginPath();
    ctx.strokeStyle = '#0F2342';
    ctx.lineWidth = 4;
    state.history.forEach((h, i) => {
      const px = plotX + (i / (state.history.length - 1)) * plotW;
      const py = plotY + plotH - ((h.nikkei - minN) / (maxN - minN)) * plotH;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = '#1E6B52';
    ctx.lineWidth = 4;
    state.history.forEach((h, i) => {
      const px = plotX + (i / (state.history.length - 1)) * plotW;
      const py = plotY + plotH - ((h.usdJpy - minF) / (maxF - minF)) * plotH;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  }

  // Historical Comparison & Real GDP Box (802..972)
  const compY = 802;
  ctx.fillStyle = '#0F2342';
  ctx.fillRect(76, compY, 928, 170);

  ctx.fillStyle = '#D4AF37';
  ctx.font = 'bold 20px "Noto Sans JP", sans-serif';
  ctx.fillText('【史実との比較・実質成長診断】', 100, compY + 30);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 21px "Noto Sans JP", sans-serif';
  const nextY = drawWrappedText(
    ctx,
    evaluation.historicalComparison,
    100,
    compY + 62,
    880,
    28,
    2
  );

  ctx.fillStyle = '#CBD5E0';
  ctx.font = '500 18px "Noto Sans JP", sans-serif';
  drawWrappedText(ctx, evaluation.growthDiagnosis, 100, nextY + 4, 880, 24, 2);

  // Footer (1010)
  ctx.fillStyle = '#555E6B';
  ctx.font = '19px "Noto Sans JP", sans-serif';
  ctx.fillText(SITE_CONFIG.gameTitle, 76, 1010);
  ctx.textAlign = 'right';
  ctx.fillText(`制作：${SITE_CONFIG.studioName}`, 1004, 1010);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}
