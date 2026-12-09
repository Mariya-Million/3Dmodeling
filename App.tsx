import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { AiGuidePanel } from './components/AiGuidePanel';
import { CriteriaTable } from './components/CriteriaTable';
import { GamePlayModal } from './components/GamePlayModal';
import { GradingPanel } from './components/GradingPanel';
import { Header } from './components/Header';
import { InteractiveGamesSection } from './components/InteractiveGamesSection';
import { TeacherEditorPanel } from './components/TeacherEditorPanel';
import { TopicSidebar } from './components/TopicSidebar';
import {
  createDefaultCriteria,
  createDefaultGrades,
  INITIAL_GAMES,
  INITIAL_TOPICS,
} from './data/initialTopics';
import type { Criterion, InteractiveGame, StudentGrade, Topic } from './types/course';

const TOPICS_STORAGE_KEY = 'bptk_blender_topics_v2';
const GAMES_STORAGE_KEY = 'bptk_blender_games_v2';

function loadSavedTopics(): Topic[] {
  try {
    const raw = localStorage.getItem(TOPICS_STORAGE_KEY);
    if (!raw) return INITIAL_TOPICS;
    const parsed = JSON.parse(raw) as Topic[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_TOPICS;
  } catch {
    return INITIAL_TOPICS;
  }
}

function loadSavedGames(): InteractiveGame[] {
  try {
    const raw = localStorage.getItem(GAMES_STORAGE_KEY);
    if (!raw) return INITIAL_GAMES;
    const parsed = JSON.parse(raw) as InteractiveGame[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_GAMES;
  } catch {
    return INITIAL_GAMES;
  }
}

function renumberTopics(list: Topic[]): Topic[] {
  return list.map((topic, index) => ({
    ...topic,
    code: `Т-${String(index + 1).padStart(2, '0')}`,
  }));
}

function triggerDownload(filename: string, content: string, dataUrl?: string) {
  const link = document.createElement('a');
  if (dataUrl) {
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function App() {
  const [topics, setTopics] = useState<Topic[]>(loadSavedTopics);
  const [games, setGames] = useState<InteractiveGame[]>(loadSavedGames);
  const [activeTopicId, setActiveTopicId] = useState<number>(() => loadSavedTopics()[0]?.id ?? 1);
  const [searchQuery, setSearchQuery] = useState('');

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [isAiGuideOpen, setIsAiGuideOpen] = useState(false);
  const [isGradingUnlocked, setIsGradingUnlocked] = useState(false);
  const [playingGame, setPlayingGame] = useState<InteractiveGame | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const gradingBoxRef = useRef<HTMLDivElement>(null);
  const pinInputRef = useRef<HTMLInputElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(TOPICS_STORAGE_KEY, JSON.stringify(topics));
    } catch {
      // Ignore quota exceeded if large files are uploaded
    }
  }, [topics]);

  useEffect(() => {
    try {
      localStorage.setItem(GAMES_STORAGE_KEY, JSON.stringify(games));
    } catch {
      // Ignore quota exceeded
    }
  }, [games]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const activeTopic = topics.find((t) => t.id === activeTopicId) ?? topics[0];
  const totalHours = topics.reduce((sum, t) => sum + (Number(t.hours) || 0), 0);
  const totalCriteriaPoints = activeTopic.criteria.reduce(
    (sum, c) => sum + (Number(c.points) || 0),
    0
  );

  const handleToggleGradingVisibility = () => {
    if (isGradingUnlocked) {
      setIsGradingUnlocked(false);
    } else {
      gradingBoxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => pinInputRef.current?.focus(), 200);
    }
  };

  const handleSelectTopic = (id: number) => {
    setActiveTopicId(id);
    setIsCreatingNew(false);
  };

  const handleOpenNewTopic = () => {
    setIsCreatingNew(true);
    setIsEditorOpen(true);
    setTimeout(() => editorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  };

  const handleEditTopicById = (id: number) => {
    setActiveTopicId(id);
    setIsCreatingNew(false);
    setIsEditorOpen(true);
    setTimeout(() => editorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  };

  const handleMoveTopic = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= topics.length) return;
    const copy = [...topics];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;
    setTopics(renumberTopics(copy));
  };

  const handleImportTopicsFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const lines = String(reader.result || '')
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      if (lines.length === 0) return;

      setTopics((prev) => {
        const baseId = Date.now();
        const appended: Topic[] = lines.map((line, i) => {
          const parts = line.split(/[;|]/).map((p) => p.trim());
          const topicTitle = parts[0] || line;
          const topicHours = parseInt(parts[1] || '2', 10) || 2;
          const nextCode = `Т-${String(prev.length + i + 1).padStart(2, '0')}`;
          return {
            id: baseId + i,
            code: nextCode,
            hours: topicHours,
            title: topicTitle,
            status: 'Жүктелді',
            statusType: 'neutral',
            shortcuts: 'Blender 4.2',
            theoryFile: file.name,
            practicalFile: 'Starter.blend',
            theory: parts[2] || `${topicTitle} тақырыбы бойынша дәріс материалы.`,
            practical: parts[3] || `${topicTitle} тақырыбы бойынша практикалық тапсырма.`,
            criteria: createDefaultCriteria(),
            grades: createDefaultGrades(nextCode, [0, 0, 0]),
          };
        });
        return renumberTopics([...prev, ...appended]);
      });
      setToastMessage(`${lines.length} тақырып файлдан сәтті жүктелді.`);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSaveEditor = (payload: {
    title: string;
    hours: number;
    theory: string;
    practical: string;
    shortcuts: string;
    theoryFile?: string;
    theoryFileDataUrl?: string;
    practicalFile?: string;
    practicalFileDataUrl?: string;
  }) => {
    if (isCreatingNew) {
      const newId = Date.now();
      const nextNum = topics.length + 1;
      const code = `Т-${String(nextNum).padStart(2, '0')}`;
      const created: Topic = {
        id: newId,
        code,
        hours: payload.hours,
        title: payload.title,
        status: 'Жаңа',
        statusType: 'neutral',
        shortcuts: payload.shortcuts,
        theoryFile: payload.theoryFile || `T${nextNum}_Lekciya.pdf`,
        practicalFile: payload.practicalFile || `T${nextNum}_Task.blend`,
        theoryFileDataUrl: payload.theoryFileDataUrl,
        practicalFileDataUrl: payload.practicalFileDataUrl,
        theory: payload.theory,
        practical: payload.practical,
        criteria: createDefaultCriteria(),
        grades: createDefaultGrades(code, [0, 0, 0]),
      };
      setTopics((prev) => renumberTopics([...prev, created]));
      setActiveTopicId(newId);
      setToastMessage(`${code} жаңа тақырыбы қосылды.`);
    } else {
      setTopics((prev) =>
        prev.map((item) => {
          if (item.id !== activeTopic.id) return item;
          return {
            ...item,
            title: payload.title,
            hours: payload.hours,
            theory: payload.theory,
            practical: payload.practical,
            shortcuts: payload.shortcuts,
            theoryFile: payload.theoryFile || item.theoryFile,
            theoryFileDataUrl: payload.theoryFileDataUrl ?? item.theoryFileDataUrl,
            practicalFile: payload.practicalFile || item.practicalFile,
            practicalFileDataUrl: payload.practicalFileDataUrl ?? item.practicalFileDataUrl,
          };
        })
      );
      setToastMessage(`${activeTopic.code} тақырыбы сақталды.`);
    }
    setIsEditorOpen(false);
    setIsCreatingNew(false);
  };

  const handleCriteriaChange = (updated: Criterion[]) => {
    setTopics((prev) =>
      prev.map((item) => (item.id === activeTopic.id ? { ...item, criteria: updated } : item))
    );
  };

  const handleSaveGrades = (updatedGrades: StudentGrade[]) => {
    const scores = updatedGrades.map((g) => g.score);
    const avg =
      scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;

    setTopics((prev) =>
      prev.map((item) => {
        if (item.id !== activeTopic.id) return item;
        return {
          ...item,
          grades: updatedGrades,
          status: avg > 0 ? `${avg} / 100 балл` : item.status,
          statusType: avg >= 70 ? 'success' : avg > 0 ? 'warning' : item.statusType,
        };
      })
    );
    setToastMessage(`${activeTopic.code} бойынша бағалар сақталды.`);
  };

  const handleDownloadTheory = () => {
    const content = [
      `БЕЙНЕУ ПОЛИТЕХНИКАЛЫҚ КОЛЛЕДЖІ`,
      `Пән: Үшөлшемді объекттерді модельдеу (Blender 4.2 LTS)`,
      `Тақырып: ${activeTopic.code} — ${activeTopic.title} (${activeTopic.hours} сағат)`,
      `Негізгі пернелер: ${activeTopic.shortcuts}`,
      ``,
      `ТЕОРИЯЛЫҚ МАТЕРИАЛ:`,
      activeTopic.theory,
      ``,
      `ПРАКТИКАЛЫҚ ТАПСЫРМА:`,
      activeTopic.practical,
    ].join('\n');

    triggerDownload(
      activeTopic.theoryFileDataUrl ? activeTopic.theoryFile : `${activeTopic.code}_Lekciya.txt`,
      content,
      activeTopic.theoryFileDataUrl
    );
    setToastMessage(`«${activeTopic.theoryFile}» жүктелді.`);
  };

  const handleDownloadPractical = () => {
    const content = [
      `Blender 4.2 LTS Практикалық тапсырма нұсқамасы`,
      `Файл атауы: ${activeTopic.practicalFile}`,
      `Тақырып: ${activeTopic.code} — ${activeTopic.title}`,
      `Негізгі пернелер: ${activeTopic.shortcuts}`,
      ``,
      `Тапсырма шарты:`,
      activeTopic.practical,
      ``,
      `Бағалау критерийлері:`,
      ...activeTopic.criteria.map((c, i) => `${i + 1}. ${c.name} (${c.points} балл) — ${c.desc}`),
    ].join('\n');

    triggerDownload(
      activeTopic.practicalFileDataUrl
        ? activeTopic.practicalFile
        : `${activeTopic.code}_Starter_Readme.txt`,
      content,
      activeTopic.practicalFileDataUrl
    );
    setToastMessage(`«${activeTopic.practicalFile}» үлгі материалы жүктелді.`);
  };

  let activeBadgeClass =
    'bg-light-surface-container-high border border-light-outline-variant text-light-on-surface-variant';
  if (activeTopic.statusType === 'success') {
    activeBadgeClass = 'bg-success-container text-on-success-container';
  } else if (activeTopic.statusType === 'warning') {
    activeBadgeClass = 'bg-warning-container text-on-warning-container';
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        isGradingUnlocked={isGradingUnlocked}
        onToggleGradingVisibility={handleToggleGradingVisibility}
        topicCount={topics.length}
        totalHours={totalHours}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 px-4 py-2.5 rounded-md bg-light-inverse-surface text-light-inverse-on-surface font-label text-label-md shadow-md flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-title-md text-light-inverse-primary" aria-hidden="true">
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main 1-Page Unified Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin py-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <TopicSidebar
          topics={topics}
          activeTopicId={activeTopic.id}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectTopic={handleSelectTopic}
          onOpenNewTopic={handleOpenNewTopic}
          onImportFile={handleImportTopicsFile}
          onMoveTopic={handleMoveTopic}
          onEditTopic={handleEditTopicById}
        />

        {/* Right Workspace (8 cols) */}
        <section className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {/* Selected Topic Banner */}
          <article className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="font-label text-label-sm px-2.5 py-0.5 rounded-sm bg-light-surface-container text-light-primary tabular-nums">
                    {activeTopic.code} · {activeTopic.hours} САҒАТ
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full tabular-nums ${activeBadgeClass}`}
                  >
                    <span className="font-label text-label-md">{activeTopic.status}</span>
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-light-on-surface mt-1">
                  {activeTopic.title}
                </h2>
              </div>

              <button
                id="edit-topic-btn"
                type="button"
                onClick={() => {
                  if (isEditorOpen && !isCreatingNew) {
                    setIsEditorOpen(false);
                  } else {
                    setIsCreatingNew(false);
                    setIsEditorOpen(true);
                  }
                }}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  edit_note
                </span>
                <span className="font-label text-label-lg whitespace-nowrap">
                  Материалды өңдеу
                </span>
              </button>
            </div>
          </article>

          {/* Teacher Authoring & Upload Panel */}
          <div ref={editorRef}>
            <TeacherEditorPanel
              isOpen={isEditorOpen}
              isCreatingNew={isCreatingNew}
              activeTopic={activeTopic}
              nextTopicNumber={topics.length + 1}
              onClose={() => {
                setIsEditorOpen(false);
                setIsCreatingNew(false);
              }}
              onSave={handleSaveEditor}
            />
          </div>

          {/* 1. Теориялық материал */}
          <article className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md">
            <header className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  menu_book
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  1. Теориялық материал
                </h3>
              </div>
              <button
                type="button"
                onClick={handleDownloadTheory}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:bg-light-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
                  download
                </span>
                <span className="font-label text-label-md whitespace-nowrap">
                  {activeTopic.theoryFile}
                </span>
              </button>
            </header>

            <p className="font-body text-body-lg text-light-on-surface leading-relaxed text-pretty whitespace-pre-line">
              {activeTopic.theory}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Негізгі пернелер:
              </span>
              <kbd className="font-label text-label-sm px-2 py-0.5 rounded-sm bg-light-surface-container text-light-primary">
                {activeTopic.shortcuts}
              </kbd>
            </div>
          </article>

          {/* 2. Практикалық тапсырма + Критерийлер + Бағалау */}
          <article className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md">
            <header className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-lg text-light-tertiary"
                  aria-hidden="true"
                >
                  view_in_ar
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  2. Практикалық тапсырма
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-md px-2.5 py-0.5 rounded-full bg-light-surface-container-high border border-light-outline-variant text-light-primary tabular-nums">
                  Ең жоғары: {totalCriteriaPoints} балл
                </span>
                <button
                  id="ai-guide-btn"
                  type="button"
                  onClick={() => setIsAiGuideOpen((prev) => !prev)}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                    auto_awesome
                  </span>
                  <span className="font-label text-label-md whitespace-nowrap">
                    ЖИ-дан нұсқаулық алу
                  </span>
                </button>
              </div>
            </header>

            <p className="font-body text-body-md text-light-on-surface text-pretty whitespace-pre-line">
              {activeTopic.practical}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-gutter-sm p-3 rounded bg-light-surface-container-low border border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary"
                  aria-hidden="true"
                >
                  folder_zip
                </span>
                <span className="font-label text-label-md text-light-on-surface">
                  Үлгі файл: {activeTopic.practicalFile}
                </span>
              </div>
              <button
                type="button"
                onClick={handleDownloadPractical}
                className="text-light-primary hover:underline cursor-pointer"
              >
                <span className="font-label text-label-md whitespace-nowrap">Жүктеп алу</span>
              </button>
            </div>

            <AiGuidePanel
              isOpen={isAiGuideOpen}
              topic={activeTopic}
              onClose={() => setIsAiGuideOpen(false)}
            />

            <CriteriaTable
              criteria={activeTopic.criteria}
              onChangeCriteria={handleCriteriaChange}
            />

            <div ref={gradingBoxRef}>
              <GradingPanel
                topicCode={activeTopic.code}
                grades={activeTopic.grades}
                isUnlocked={isGradingUnlocked}
                pinInputRef={pinInputRef}
                onUnlock={() => setIsGradingUnlocked(true)}
                onLock={() => setIsGradingUnlocked(false)}
                onSaveGrades={handleSaveGrades}
              />
            </div>
          </article>

          {/* 3. Интерактивті тапсырмалар мен ойындар */}
          <InteractiveGamesSection
            activeTopicId={activeTopic.id}
            activeTopicCode={activeTopic.code}
            games={games}
            onAddGame={(newGame) => {
              setGames((prev) => [...prev, newGame]);
              setToastMessage(`«${newGame.title}» тапсырмалар тізіміне қосылды.`);
            }}
            onPlayGame={(game) => setPlayingGame(game)}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest mt-gutter-lg">
        <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-body text-body-sm text-light-on-surface-variant">
            © 2026 Бейнеу политехникалық колледжі · «Үшөлшемді объекттерді модельдеу» ({totalHours} сағат)
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            BLENDER 4.2 LTS · КМ 04
          </span>
        </div>
      </footer>

      <GamePlayModal game={playingGame} onClose={() => setPlayingGame(null)} />
    </div>
  );
}
