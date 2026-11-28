import { useEffect, useState } from 'react';
import { Cookie, Eye, EyeOff, Moon, Sparkles, Sun } from 'lucide-react';
import {
  ALL_EMOTIONS_MAP,
  type CharacterProfile,
  DAY_EMOTIONS,
  getAssetImageUrl,
  NIGHT_EMOTIONS,
} from '../data/worldData';

interface CharacterCardProps {
  character: CharacterProfile;
  selectedState: number;
  isTmiRevealed: boolean;
  onSelectState: (num: number) => void;
  onToggleTmi: () => void;
}

export function CharacterCard({
  character,
  selectedState,
  isTmiRevealed,
  onSelectState,
  onToggleTmi,
}: CharacterCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const currentEmotion = ALL_EMOTIONS_MAP[selectedState];
  const imgUrl = getAssetImageUrl(character.imageCode, selectedState);

  useEffect(() => {
    setImgFailed(false);
  }, [imgUrl]);

  const showDayGrid = character.expressionScope === 'all' || character.expressionScope === 'day';
  const showNightGrid = character.expressionScope === 'all' || character.expressionScope === 'night';

  return (
    <article className="rounded-3xl p-6 sm:p-7 bg-white/75 dark:bg-purple-950/40 border border-slate-200/90 dark:border-purple-900/40 glass-card shadow-lg flex flex-col gap-5 transition-colors duration-300 hover:border-purple-400/50">
      {/* Top Row: Portrait + Profile Info */}
      <div className="flex flex-col sm:flex-row gap-6">
        {/* Portrait Viewer */}
        <div className="w-full sm:w-48 md:w-52 flex flex-col items-center shrink-0">
          <div className="w-48 h-64 sm:w-48 sm:h-64 md:w-52 md:h-72 rounded-2xl bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 border border-purple-500/30 overflow-hidden relative shadow-md group">
            {!imgFailed ? (
              <img
                src={imgUrl}
                alt={`${character.name} - ${currentEmotion?.fullLabel ?? ''}`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-dream-900 via-purple-950 to-slate-950 text-purple-100">
                <Sparkles className="w-7 h-7 text-purple-300/70 mb-2" />
                <span className="text-base font-bold">{character.name}</span>
                <span className="text-xs text-purple-300/80 mt-1">
                  {currentEmotion?.fullLabel ?? '이미지 준비 중'}
                </span>
              </div>
            )}

            {/* Current Emotion Caption */}
            <div className="absolute bottom-2 inset-x-2 px-2.5 py-1 rounded-lg bg-black/75 text-center text-xs font-semibold text-white truncate backdrop-blur-sm">
              {currentEmotion?.fullLabel ?? ''}
            </div>
          </div>

          {character.expressionScope === 'day' && (
            <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-amber-700 dark:text-amber-300 font-medium">
              <Sun className="w-3.5 h-3.5" />
              <span>현실 표정 전용</span>
            </span>
          )}
          {character.expressionScope === 'night' && (
            <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-purple-600 dark:text-purple-300 font-medium">
              <Moon className="w-3.5 h-3.5" />
              <span>딥나이트 전용</span>
            </span>
          )}
        </div>

        {/* Profile Details */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {character.name}
              </h3>
              <span className="text-xs font-semibold text-slate-600 dark:text-purple-200">
                {character.role}
              </span>
            </div>

            {/* Ability & Tier */}
            <div className="mb-3.5 space-y-1 text-xs">
              <div className="text-slate-500 dark:text-slate-400 font-medium">
                자각 능력:{' '}
                <span className="font-bold text-purple-700 dark:text-purple-300">
                  {character.ability}
                </span>
              </div>
              <div className="text-slate-500 dark:text-slate-400 font-medium">
                경지 등급:{' '}
                <span className="font-semibold text-amber-700 dark:text-amber-400">
                  {character.tier}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
              {character.desc}
            </p>
          </div>

          {/* TMI & Behind (Click to Reveal) */}
          <div className="relative rounded-2xl bg-purple-50/80 dark:bg-purple-950/60 border border-purple-200/70 dark:border-purple-800/50 overflow-hidden">
            <div className="p-3.5">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-bold text-xs text-purple-700 dark:text-purple-300 inline-flex items-center gap-1.5">
                  <Cookie className="w-3.5 h-3.5" />
                  <span>TMI &amp; 비하인드</span>
                </span>
                {isTmiRevealed && (
                  <button
                    type="button"
                    onClick={onToggleTmi}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-300 transition-colors cursor-pointer"
                  >
                    <EyeOff className="w-3 h-3" />
                    <span>가리기</span>
                  </button>
                )}
              </div>

              <p
                className={`text-xs text-slate-700 dark:text-slate-300 leading-relaxed transition-all duration-300 ${
                  isTmiRevealed ? 'blur-0 opacity-100' : 'blur-sm opacity-35 select-none'
                }`}
              >
                {character.tmi}
              </p>
            </div>

            {!isTmiRevealed && (
              <button
                type="button"
                onClick={onToggleTmi}
                aria-label={`${character.name} TMI 및 비하인드 열기`}
                className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-purple-100/65 dark:bg-dream-950/75 backdrop-blur-[3px] hover:bg-purple-100/80 dark:hover:bg-dream-900/80 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-purple-500"
              >
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-purple-900/80 text-purple-700 dark:text-purple-200 text-xs font-bold shadow-sm border border-purple-200 dark:border-purple-700/60">
                  <Eye className="w-3.5 h-3.5" />
                  <span>클릭해서 TMI &amp; 비하인드 보기</span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Emotion Word Grid */}
      <div className="pt-4 border-t border-slate-200/80 dark:border-purple-900/40 space-y-3">
        {showDayGrid && (
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-700 dark:text-amber-300 mb-2">
              <Sun className="w-3.5 h-3.5" />
              <span>현실 (낮) 표정</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {DAY_EMOTIONS.map((emotion) => {
                const isActive = selectedState === emotion.num;
                return (
                  <button
                    key={emotion.num}
                    type="button"
                    onClick={() => onSelectState(emotion.num)}
                    className={`px-2 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${
                      isActive
                        ? 'bg-amber-500 text-white shadow-sm shadow-amber-500/30'
                        : 'bg-amber-50/90 dark:bg-purple-900/35 text-slate-700 dark:text-slate-200 border border-amber-200/70 dark:border-purple-800/40 hover:bg-amber-100 dark:hover:bg-purple-900/60'
                    }`}
                  >
                    {emotion.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {showNightGrid && (
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-purple-700 dark:text-purple-300 mb-2">
              <Moon className="w-3.5 h-3.5" />
              <span>딥나이트 (꿈 · 전투)</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-1.5">
              {NIGHT_EMOTIONS.map((emotion) => {
                const isActive = selectedState === emotion.num;
                return (
                  <button
                    key={emotion.num}
                    type="button"
                    onClick={() => onSelectState(emotion.num)}
                    className={`px-2 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-purple-500 ${
                      isActive
                        ? 'bg-purple-600 text-white shadow-sm shadow-purple-500/30'
                        : 'bg-purple-50/80 dark:bg-purple-900/40 text-slate-700 dark:text-slate-200 border border-purple-200/70 dark:border-purple-800/40 hover:bg-purple-100 dark:hover:bg-purple-800/60'
                    }`}
                  >
                    {emotion.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
