import React, { useState } from 'react';
import { ROADMAP_VOTE_OPTIONS, SITE_CONFIG } from '../config/siteConfig';
import { SCENARIO_ORDER, SCENARIOS } from '../data/scenarios';
import {
  CollectionProgress,
  EvaluationResult,
  GameState,
} from '../types/game';

interface SupportBoxProps {
  placement: 'title' | 'result';
  state?: GameState;
  evaluation?: EvaluationResult;
  collection?: CollectionProgress;
}

export const SupportBox: React.FC<SupportBoxProps> = ({
  placement,
  state,
  evaluation,
  collection,
}) => {
  const [selectedVoteId, setSelectedVoteId] = useState<string | null>(null);
  const [copiedVote, setCopiedVote] = useState<boolean>(false);
  const [expandedOnTitle, setExpandedOnTitle] = useState<boolean>(false);

  const clearedCount = collection
    ? SCENARIO_ORDER.filter((id) => collection[id]?.cleared).length
    : 0;

  const getEmotionalCopy = () => {
    if (placement === 'title' || !evaluation || !state) {
      return {
        badge: '個人開発・継続アップデート中',
        heading: 'あなたの応援と感想が、次の歴史シナリオを作ります',
        body: '個人でコツコツ開発しています。金額なしの応援メッセージ（ファンレター）や不具合報告、コーヒー1杯分の開発支援をいただけるとアップデートの大きな燃料になります！',
      };
    }

    if (clearedCount === 4 && evaluation.rank !== 'F') {
      return {
        badge: '🏆 4大シナリオ完全制覇達成！',
        heading: '全時代クリア、本当にありがとうございます！',
        body: '4つの歴史的難局をすべて乗り越えたあなたに開発者より最大の敬意を！もし本作を楽しんでいただけたら、新シナリオ追加に向けたコーヒー1杯分の応援（投げ銭）や制覇報告レターをいただけると飛び上がって喜びます☕',
      };
    }

    if (evaluation.rank === 'S') {
      return {
        badge: '🎉 最高評価「Sランク（歴史改変）」達成！',
        heading: '見事な手腕でした！開発者に祝杯コーヒーを奢りませんか？',
        body: '最高難度の歴史改変クリアおめでとうございます！個人開発で無料公開を続けるため、もし「面白かった！」と感じていただけたら、ワンコイン応援（¥100〜）やファンレターで次の新シナリオ開発を後押ししていただけると嬉しいです☕',
      };
    }

    if (evaluation.rank !== 'F') {
      return {
        badge: `🏛️ 全40回会合（5年間）完走お疲れさまでした！（制覇 ${clearedCount}/4）`,
        heading: '5年間の板挟み生活、いかがでしたか？',
        body: '最後まで遊んでくださり本当にありがとうございます！いただいた応援（投げ銭）とファンレターは、すべて新シナリオ追加や経済モデルの改善に使わせていただいています。一言の感想だけでも大歓迎です！',
      };
    }

    return {
      badge: '🔥 日銀総裁の椅子は過酷でした…！',
      heading: 'プレイありがとうございます！感想・要望で開発に参加しませんか？',
      body: '「このイベントが鬼畜すぎる！」「こう改善してほしい」といった金額なしの無料ファンレターだけでも大歓迎です。もし応援していただけるなら、コーヒー1杯分のサポートが次週アップデートの原動力になります☕',
    };
  };

  const handleSelectVote = async (voteId: string, label: string) => {
    setSelectedVoteId(voteId);
    const playContext =
      state && evaluation
        ? `（${SCENARIOS[state.scenarioId].shortTitle}・評価${evaluation.rank}「${evaluation.titleName}」までプレイ）`
        : '';
    const draftMessage = `『日銀総裁シミュレーション』楽しく遊びました！${playContext}\n次回アップデートでは「${label}」の追加を応援しています！`;

    try {
      await navigator.clipboard.writeText(draftMessage);
      setCopiedVote(true);
      setTimeout(() => setCopiedVote(false), 4000);
    } catch {
      // clipboard fallback ignored
    }
  };

  const copy = getEmotionalCopy();
  const showRoadmap = placement === 'result' || expandedOnTitle;

  return (
    <section className={`support-card placement-${placement}`}>
      <div className="support-header">
        <span className="support-badge">{copy.badge}</span>
        <h3 className="support-heading">{copy.heading}</h3>
        <p className="support-body">{copy.body}</p>
      </div>

      <div className="support-tiers" aria-label="応援の目安">
        <div className="tier-pill">
          <strong>💬 ¥0</strong>
          <span>無料ファンレター・要望</span>
        </div>
        <div className="tier-pill highlight">
          <strong>☕ ¥100〜</strong>
          <span>缶コーヒー1杯分の応援</span>
        </div>
        <div className="tier-pill">
          <strong>🏛️ ¥500〜</strong>
          <span>新シナリオ開発スポンサー</span>
        </div>
      </div>

      {placement === 'title' && !expandedOnTitle ? (
        <button
          type="button"
          className="btn-roadmap-expand"
          onClick={() => setExpandedOnTitle(true)}
        >
          🗳️ 次回追加してほしい新シナリオ・機能に投票する ▼
        </button>
      ) : null}

      {showRoadmap && (
        <div className="roadmap-vote-box">
          <div className="roadmap-vote-title">
            🗳️ 次に遊びたいアプデをタップ（応援メッセージ文を自動コピーします）
          </div>
          <div className="roadmap-vote-grid">
            {ROADMAP_VOTE_OPTIONS.map((opt) => {
              const isSelected = selectedVoteId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className={`vote-option-btn ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelectVote(opt.id, opt.label)}
                >
                  <span className="vote-tag">{opt.tag}</span>
                  <span className="vote-label">{opt.label}</span>
                </button>
              );
            })}
          </div>
          {copiedVote && (
            <div className="vote-copied-toast">
              ✓ 応援リクエスト文をコピーしました！下のボタンからそのまま貼り付けて送れます
            </div>
          )}
        </div>
      )}

      <div className="support-cta-group">
        <a
          href={SITE_CONFIG.fanLetterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-support-primary"
        >
          {selectedVoteId
            ? '☕ コピーした要望を添えて応援・投げ銭を送る（¥0〜）'
            : SITE_CONFIG.fanLetterLabel}
        </a>
        <a
          href={SITE_CONFIG.noteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-support-secondary"
        >
          📖 {SITE_CONFIG.noteSupportLabel}
        </a>
      </div>

      <p className="support-micro-note">
        ※OFUSEは会員登録不要で、0円の応援メッセージのみでも、100円からの少額投げ銭付きレターでも30秒で送れます。
      </p>
    </section>
  );
};
