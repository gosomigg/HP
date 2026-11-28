import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  CloudMoon,
  MapPin,
  Menu,
  Moon,
  School,
  Shield,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { AmbientCanvas } from './components/AmbientCanvas';
import { CharacterCard } from './components/CharacterCard';
import { MonsterCodex } from './components/MonsterCodex';
import { CHARACTERS, FACTION_TABS, type FactionId } from './data/worldData';

export default function App() {
  const [isDeepNight, setIsDeepNight] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaction, setActiveFaction] = useState<FactionId>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [selectedStates, setSelectedStates] = useState<Record<string, number>>(() =>
    Object.fromEntries(CHARACTERS.map((char) => [char.id, char.defaultState]))
  );

  const [revealedTmis, setRevealedTmis] = useState<Record<string, boolean>>({});

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDeepNight);
  }, [isDeepNight]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2800);
  };

  const handleToggleTheme = () => {
    const next = !isDeepNight;
    setIsDeepNight(next);
    showToast(
      next
        ? '딥나이트 모드로 전환되었습니다. (꿈의 파장이 짙어집니다)'
        : '현실 낮 모드로 전환되었습니다. (소미고의 평온한 오후)'
    );
  };

  const handleSelectState = (charId: string, num: number) => {
    setSelectedStates((prev) => ({ ...prev, [charId]: num }));
  };

  const handleToggleTmi = (charId: string) => {
    setRevealedTmis((prev) => ({ ...prev, [charId]: !prev[charId] }));
  };

  const filteredCharacters =
    activeFaction === 'all'
      ? CHARACTERS
      : CHARACTERS.filter((char) => char.faction === activeFaction);

  return (
    <div className="min-h-screen bg-amber-50/40 text-slate-800 dark:bg-dream-950 dark:text-slate-100 transition-colors duration-700 font-sans relative overflow-x-hidden">
      {/* Interactive Background Canvas */}
      <AmbientCanvas isDeepNight={isDeepNight} />

      {/* Global Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 right-6 z-50 transition-all duration-300 bg-slate-900/90 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-purple-500/30 glass-card ${
          toastMsg
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
      >
        <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
        <span className="text-sm font-medium">{toastMsg}</span>
      </div>

      {/* Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/75 dark:bg-dream-950/75 border-b border-amber-200/60 dark:border-purple-900/30 glass-card transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-purple-600 flex items-center justify-center text-white shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform">
              <Moon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold tracking-wider text-purple-600 dark:text-purple-400 block leading-none mb-0.5">
                소미고등학교
              </span>
              <span className="text-base sm:text-lg font-extrabold tracking-tight font-display bg-clip-text text-transparent bg-gradient-to-r from-amber-600 via-purple-600 to-indigo-600 dark:from-amber-200 dark:via-purple-300 dark:to-indigo-300 whitespace-nowrap">
                파자마: 꿈 수호 동아리
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-2 text-sm font-medium">
            <a
              href="#lore"
              className="px-3.5 py-2 rounded-lg hover:text-purple-600 dark:hover:text-purple-400 transition-colors whitespace-nowrap"
            >
              세계관
            </a>
            <a
              href="#characters"
              className="px-3.5 py-2 rounded-lg hover:text-purple-600 dark:hover:text-purple-400 transition-colors whitespace-nowrap"
            >
              캐릭터 도감
            </a>
            <a
              href="#codex"
              className="px-3.5 py-2 rounded-lg hover:text-purple-600 dark:hover:text-purple-400 transition-colors whitespace-nowrap"
            >
              몽괴수 도감
            </a>
          </nav>

          {/* Day / Deep Night Toggle & Mobile Menu */}
          <div className="flex items-center space-x-2.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleTheme}
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all duration-300 bg-amber-100 border-amber-300 text-amber-900 hover:bg-amber-200 dark:bg-purple-950/80 dark:border-purple-600/50 dark:text-purple-200 dark:hover:bg-purple-900/80 shadow-sm cursor-pointer whitespace-nowrap"
            >
              {isDeepNight ? (
                <Moon className="w-3.5 h-3.5 text-purple-400" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-amber-500" />
              )}
              <span>{isDeepNight ? '딥나이트 (밤)' : '현실 (낮)'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="메뉴 열기"
              className="md:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-purple-900/40 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden px-4 pt-2 pb-4 space-y-1 bg-white/95 dark:bg-dream-950/95 border-b border-purple-900/20 glass-card">
            <a
              href="#lore"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium hover:bg-purple-50 dark:hover:bg-purple-900/30"
            >
              세계관 &amp; 무대
            </a>
            <a
              href="#characters"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium hover:bg-purple-50 dark:hover:bg-purple-900/30"
            >
              캐릭터 도감
            </a>
            <a
              href="#codex"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium hover:bg-purple-50 dark:hover:bg-purple-900/30"
            >
              몽괴수 도감
            </a>
          </div>
        )}
      </header>

      <main className="relative z-10 pt-20">
        {/* HERO SECTION */}
        <section className="min-h-[82vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-amber-300 dark:border-purple-600/40 bg-amber-100/70 dark:bg-purple-900/30 text-amber-900 dark:text-purple-200 text-xs sm:text-sm font-semibold shadow-sm backdrop-blur-md animate-float-slow">
              <span>소미고등학교 제3특이점 비공식 비밀 결사</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-display leading-tight text-balance">
              낮에는{' '}
              <span className="text-amber-600 dark:text-amber-400 underline decoration-wavy decoration-amber-400/60">
                낮잠 동아리
              </span>
              ,
              <br />
              밤에는{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 dark:from-purple-300 dark:via-pink-300 dark:to-indigo-300">
                무의식을 지키는 자들
              </span>
              .
            </h1>

            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              겉으로는 수업을 째고 낮잠이나 자는 한량 집단이지만, 그 실체는 타인의 악몽{' '}
              <b className="font-bold text-slate-800 dark:text-white">&apos;딥나이트&apos;</b>로
              잠입해 정신을 갉아먹는{' '}
              <b className="font-bold text-slate-800 dark:text-white">&apos;몽괴수&apos;</b>를
              토벌하는 소미고등학교의 수호자들. 당신은 오늘, 파자마의 문을 두드립니다.
            </p>

            {/* Primary Hero CTAs */}
            <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
              <a
                href="#characters"
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 transition-all inline-flex items-center space-x-2"
              >
                <Users className="w-4 h-4" />
                <span>부원 및 인물 살펴보기</span>
              </a>
              <a
                href="#codex"
                className="px-7 py-3.5 rounded-2xl bg-white/80 dark:bg-purple-900/30 hover:bg-white dark:hover:bg-purple-900/50 text-slate-800 dark:text-white font-bold text-sm border border-slate-300 dark:border-purple-600/40 shadow-md backdrop-blur-md hover:scale-105 transition-all inline-flex items-center space-x-2"
              >
                <BookOpen className="w-4 h-4 text-purple-500 dark:text-purple-300" />
                <span>몽괴수 도감 보기</span>
              </a>
            </div>

            {/* World Summary Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-8">
              <div className="p-4 rounded-2xl bg-white/65 dark:bg-purple-950/40 border border-slate-200 dark:border-purple-900/30 glass-card">
                <div className="text-2xl font-black text-purple-600 dark:text-purple-400 tabular-nums">
                  11인
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">주연 등장인물</div>
              </div>
              <div className="p-4 rounded-2xl bg-white/65 dark:bg-purple-950/40 border border-slate-200 dark:border-purple-900/30 glass-card">
                <div className="text-2xl font-black text-amber-500 tabular-nums">23종</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  인물별 표정·상황
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/65 dark:bg-purple-950/40 border border-slate-200 dark:border-purple-900/30 glass-card">
                <div className="text-2xl font-black text-indigo-500 tabular-nums">4등급</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  악몽 몽괴수 체계
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white/65 dark:bg-purple-950/40 border border-slate-200 dark:border-purple-900/30 glass-card">
                <div className="text-2xl font-black text-pink-500">특이점</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  소미고등학교 무대
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* UNIVERSE & RULES SECTION */}
        <section id="lore" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <p className="text-xs sm:text-sm font-bold tracking-widest text-purple-600 dark:text-purple-400">
              Universe &amp; Mechanics
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-balance">
              현실의 이면, 무의식이 맞닿는 밤의 세계
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              소미고등학교의 낮과 딥나이트의 밤을 지배하는 3대 절대 법칙과 핵심 설정입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-3xl p-8 bg-white/75 dark:bg-purple-950/40 border border-slate-200 dark:border-purple-900/40 glass-card hover:border-purple-500/40 transition-all hover:-translate-y-1 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-6">
                <School className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">소미고등학교 (Somi High)</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                단정한 인문계 고등학교지만, 도시에서 현실과 딥나이트의 차원 결계가 가장 얇은{' '}
                <b>&apos;몽계 특이점&apos;</b> 정중앙에 세워져 있습니다. 집단 악몽, 가위눌림,
                기면증 등 괴담의 태반이 실제 몽괴수의 소행입니다.
              </p>
              <div className="text-xs font-semibold text-purple-600 dark:text-purple-300 flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>구관 3층 구석 빈 교실 = 파자마 아지트</span>
              </div>
            </div>

            <div className="rounded-3xl p-8 bg-white/75 dark:bg-purple-950/40 border border-slate-200 dark:border-purple-900/40 glass-card hover:border-purple-500/40 transition-all hover:-translate-y-1 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-6">
                <CloudMoon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">딥나이트 &amp; 자각(루시드)</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                타깃 피해자의 무의식, 트라우마, 욕망이 풍경으로 투영되는 초현실 이세계.{' '}
                <b>&quot;이곳은 꿈이다&quot;</b>라는 확고한 자각을 유지하면 상상력을 무기로
                구체화할 수 있으나, 공포에 질려 자각이 깨지면 평범한 학생으로 약화됩니다.
              </p>
              <div className="text-xs font-semibold text-purple-600 dark:text-purple-300 flex items-center space-x-1.5">
                <Shield className="w-3.5 h-3.5 shrink-0" />
                <span>자각력 = 전투 능력의 원천</span>
              </div>
            </div>

            <div className="rounded-3xl p-8 bg-white/75 dark:bg-purple-950/40 border border-slate-200 dark:border-purple-900/40 glass-card hover:border-purple-500/40 transition-all hover:-translate-y-1 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">특수 아로마 향수 &amp; 귀환</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                강채린이 조향하는 특수 향수를 손목이나 베개에 뿌려 동일 좌표로 동시 다이브합니다.
                꿈속 부상은 현실의 두통과 무기력으로 전이되며, 자각을 완전히 잃은 채 패배하면 영원히
                깨어나지 못하는 코마 위험이 따릅니다.
              </p>
              <div className="text-xs font-semibold text-purple-600 dark:text-purple-300 flex items-center space-x-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>향수의 잔향이 소멸하기 전 귀환 필수</span>
              </div>
            </div>
          </div>
        </section>

        {/* CHARACTER ROSTER SECTION */}
        <section id="characters" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <p className="text-xs sm:text-sm font-bold tracking-widest text-purple-600 dark:text-purple-400">
              Characters &amp; Expressions
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-balance">
              11인의 인물 &amp; 감정별 일러스트
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              세력별로 등장인물을 살펴보고, 아래 감정 단어를 눌러 낮과 딥나이트에서의 다양한 표정을
              감상해 보세요.
            </p>

            {/* Faction Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {FACTION_TABS.map((tab) => {
                const isActive = activeFaction === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFaction(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'font-bold bg-purple-600 text-white shadow-md shadow-purple-500/20'
                        : 'font-semibold bg-white/75 dark:bg-purple-950/40 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-purple-900/40 hover:bg-purple-100 dark:hover:bg-purple-900/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Character Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredCharacters.map((char) => (
              <CharacterCard
                key={char.id}
                character={char}
                selectedState={selectedStates[char.id] ?? char.defaultState}
                isTmiRevealed={Boolean(revealedTmis[char.id])}
                onSelectState={(num) => handleSelectState(char.id, num)}
                onToggleTmi={() => handleToggleTmi(char.id)}
              />
            ))}
          </div>
        </section>

        {/* MONSTER CODEX SECTION */}
        <MonsterCodex />
      </main>

      {/* FOOTER */}
      <footer className="py-12 border-t border-slate-200 dark:border-purple-900/30 text-center text-xs text-slate-500 dark:text-slate-400 relative z-10">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <div className="flex items-center justify-center space-x-2 text-purple-600 dark:text-purple-400 font-extrabold text-sm">
            <Moon className="w-4 h-4" />
            <span>파자마: 꿈 수호 동아리 (Somi High School Dream Nexus)</span>
          </div>
          <p>© 2026 Pajama Project. All rights reserved.</p>
          <div className="flex justify-center space-x-4 pt-2 text-slate-400">
            <a href="#lore" className="hover:text-purple-500 transition-colors">
              세계관
            </a>
            <span aria-hidden="true">·</span>
            <a href="#characters" className="hover:text-purple-500 transition-colors">
              캐릭터 도감
            </a>
            <span aria-hidden="true">·</span>
            <a href="#codex" className="hover:text-purple-500 transition-colors">
              몽괴수 도감
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
