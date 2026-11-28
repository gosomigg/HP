import { useState } from 'react';
import { Ghost } from 'lucide-react';
import { getAssetImageUrl, MONSTERS, type MonsterEntry } from '../data/worldData';

const ACCENT_STYLES: Record<
  MonsterEntry['accent'],
  {
    cardBorder: string;
    riskText: string;
    imgGradient: string;
    formText: string;
    categoryText: string;
  }
> = {
  slate: {
    cardBorder: 'border-slate-200 dark:border-purple-900/40',
    riskText: 'text-slate-600 dark:text-slate-300',
    imgGradient: 'from-slate-800 to-black border-purple-900/30',
    formText: 'text-purple-600 dark:text-purple-300',
    categoryText: 'text-purple-200',
  },
  cyan: {
    cardBorder: 'border-slate-200 dark:border-purple-900/40',
    riskText: 'text-cyan-700 dark:text-cyan-300',
    imgGradient: 'from-slate-900 to-cyan-950 border-purple-900/30',
    formText: 'text-cyan-700 dark:text-cyan-400',
    categoryText: 'text-cyan-200',
  },
  purple: {
    cardBorder: 'border-purple-300 dark:border-purple-600/50 shadow-lg shadow-purple-500/10',
    riskText: 'text-purple-700 dark:text-purple-300',
    imgGradient: 'from-purple-950 to-black border-purple-500/40',
    formText: 'text-pink-600 dark:text-pink-400',
    categoryText: 'text-purple-200',
  },
  red: {
    cardBorder: 'border-red-300 dark:border-red-900/50',
    riskText: 'text-red-700 dark:text-red-300',
    imgGradient: 'from-red-950 via-purple-950 to-black border-red-500/30',
    formText: 'text-red-600 dark:text-red-400',
    categoryText: 'text-red-200',
  },
};

function MonsterCard({ monster }: { monster: MonsterEntry }) {
  const [imgFailed, setImgFailed] = useState(false);
  const styles = ACCENT_STYLES[monster.accent];
  const imgUrl = getAssetImageUrl('DE', monster.imageNum);

  return (
    <article
      className={`rounded-3xl p-6 bg-white/75 dark:bg-purple-950/40 border glass-card flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${styles.cardBorder}`}
    >
      <div>
        {/* Header Metadata (No code labels) */}
        <div className="flex items-center justify-between gap-2 mb-4 text-xs">
          <span className={`font-bold ${styles.riskText}`}>{monster.riskLabel}</span>
          <span className="font-semibold text-slate-500 dark:text-slate-400">
            {monster.category}
          </span>
        </div>

        {/* Monster Preview Image */}
        <div
          className={`w-full h-44 rounded-2xl bg-gradient-to-br flex items-center justify-center relative overflow-hidden mb-5 border ${styles.imgGradient}`}
        >
          {!imgFailed ? (
            <img
              src={imgUrl}
              alt={`${monster.name} 몽괴수`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center p-4 text-center text-purple-100">
              <Ghost className="w-7 h-7 text-purple-300/70 mb-2" />
              <span className="text-sm font-bold">{monster.name}</span>
              <span className={`text-[11px] mt-0.5 ${styles.categoryText}`}>{monster.category}</span>
            </div>
          )}
          <div
            className={`absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/75 text-[10px] font-semibold backdrop-blur-sm ${styles.categoryText}`}
          >
            {monster.category}
          </div>
        </div>

        {/* Title & Details */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
          {monster.gradeLabel}
        </h3>
        <p className={`text-xs font-semibold mb-3 ${styles.formText}`}>{monster.form}</p>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {monster.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-purple-900/40 text-[11px] text-slate-500 dark:text-slate-400">
        {monster.countermeasure}
      </div>
    </article>
  );
}

export function MonsterCodex() {
  return (
    <section id="codex" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <p className="text-xs sm:text-sm font-bold tracking-widest text-red-500 dark:text-red-400">
          Nightmare Codex · Dream Eater
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-balance">
          악몽의 포식자, 몽괴수 도감
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
          딥나이트에 똬리를 틀고 사람들의 기억과 감정을 좀먹는 4가지 위험 등급의 몽괴수(Dream
          Eater)들입니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {MONSTERS.map((monster) => (
          <MonsterCard key={monster.id} monster={monster} />
        ))}
      </div>
    </section>
  );
}
