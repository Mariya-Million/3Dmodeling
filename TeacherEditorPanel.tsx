import { useEffect, useState, type ChangeEvent } from 'react';
import type { Topic } from '../types/course';

interface TeacherEditorPanelProps {
  isOpen: boolean;
  isCreatingNew: boolean;
  activeTopic: Topic;
  nextTopicNumber: number;
  onClose: () => void;
  onSave: (payload: {
    title: string;
    hours: number;
    theory: string;
    practical: string;
    shortcuts: string;
    theoryFile?: string;
    theoryFileDataUrl?: string;
    practicalFile?: string;
    practicalFileDataUrl?: string;
  }) => void;
}

export function TeacherEditorPanel({
  isOpen,
  isCreatingNew,
  activeTopic,
  nextTopicNumber,
  onClose,
  onSave,
}: TeacherEditorPanelProps) {
  const [title, setTitle] = useState('');
  const [hours, setHours] = useState(2);
  const [shortcuts, setShortcuts] = useState('Blender 4.2');
  const [theory, setTheory] = useState('');
  const [practical, setPractical] = useState('');
  const [theoryFile, setTheoryFile] = useState('');
  const [theoryFileDataUrl, setTheoryFileDataUrl] = useState<string | undefined>(undefined);
  const [practicalFile, setPracticalFile] = useState('');
  const [practicalFileDataUrl, setPracticalFileDataUrl] = useState<string | undefined>(undefined);
  const [loadingField, setLoadingField] = useState<'theory' | 'practical' | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setAiError(null);
    if (isCreatingNew) {
      setTitle('');
      setHours(2);
      setShortcuts('Blender 4.2');
      setTheory('');
      setPractical('');
      setTheoryFile('');
      setTheoryFileDataUrl(undefined);
      setPracticalFile('');
      setPracticalFileDataUrl(undefined);
    } else {
      setTitle(activeTopic.title);
      setHours(activeTopic.hours);
      setShortcuts(activeTopic.shortcuts);
      setTheory(activeTopic.theory);
      setPractical(activeTopic.practical);
      setTheoryFile(activeTopic.theoryFile);
      setTheoryFileDataUrl(activeTopic.theoryFileDataUrl);
      setPracticalFile(activeTopic.practicalFile);
      setPracticalFileDataUrl(activeTopic.practicalFileDataUrl);
    }
  }, [isOpen, isCreatingNew, activeTopic]);

  if (!isOpen) return null;

  const handleTheoryFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setTheoryFile(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setTheoryFileDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePracticalFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPracticalFile(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPracticalFileDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateAI = async (target: 'theory' | 'practical') => {
    setAiError(null);
    setLoadingField(target);
    try {
      const endpoint =
        target === 'theory' ? '/api/ai/generate-theory' : '/api/ai/generate-practical';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim() || activeTopic.title || '3D модельдеу тақырыбы',
          hours,
          shortcuts,
        }),
      });
      const data = (await res.json()) as { text?: string; error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'ЖИ жауабын алу мүмкін болмады.');
      }
      if (data.text) {
        if (target === 'theory') setTheory(data.text);
        else setPractical(data.text);
      }
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'ЖИ қызметімен байланысу қатесі.');
    } finally {
      setLoadingField(null);
    }
  };

  const handleSubmit = () => {
    onSave({
      title: title.trim() || 'Жаңа тақырып',
      hours: Math.min(8, Math.max(1, Number(hours) || 2)),
      theory: theory.trim() || 'Теориялық материал енгізілді.',
      practical: practical.trim() || 'Практикалық тапсырма шарты енгізілді.',
      shortcuts: shortcuts.trim() || 'Blender 4.2',
      theoryFile: theoryFile || undefined,
      theoryFileDataUrl,
      practicalFile: practicalFile || undefined,
      practicalFileDataUrl,
    });
  };

  return (
    <article
      id="teacher-editor-panel"
      className="p-gutter-lg rounded-md bg-light-surface-container-low border border-light-primary shadow-sm flex flex-col gap-gutter-md"
    >
      <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
        <h3 className="font-headline text-title-lg text-light-primary">
          {isCreatingNew
            ? `Жаңа тақырып қосу (Т-${String(nextTopicNumber).padStart(2, '0')})`
            : `${activeTopic.code} тақырыбын өңдеу`}
        </h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Өңдеу панелін жабу"
          className="p-1 rounded text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </div>

      {aiError && (
        <div
          role="alert"
          className="px-3 py-2 rounded bg-light-error-container text-light-on-error-container font-body text-body-sm"
        >
          {aiError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md">
        <div className="md:col-span-6 flex flex-col gap-1">
          <label
            htmlFor="edit-title-input"
            className="font-label text-label-md text-light-on-surface"
          >
            Тақырып атауы
          </label>
          <input
            id="edit-title-input"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Мысалы: Полигоналды модельдеу негіздері"
            className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
          />
        </div>
        <div className="md:col-span-4 flex flex-col gap-1">
          <label
            htmlFor="edit-shortcuts-input"
            className="font-label text-label-md text-light-on-surface"
          >
            Негізгі пернелер
          </label>
          <input
            id="edit-shortcuts-input"
            type="text"
            value={shortcuts}
            onChange={(e) => setShortcuts(e.target.value)}
            placeholder="G · R · S · Tab"
            className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
          />
        </div>
        <div className="md:col-span-2 flex flex-col gap-1">
          <label
            htmlFor="edit-hours-input"
            className="font-label text-label-md text-light-on-surface"
          >
            Сағат саны
          </label>
          <input
            id="edit-hours-input"
            type="number"
            min={1}
            max={8}
            value={hours}
            onChange={(e) => setHours(parseInt(e.target.value, 10) || 2)}
            className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:border-light-primary focus:outline-none"
          />
        </div>
      </div>

      {/* Theory Editor */}
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <label
            htmlFor="edit-theory-input"
            className="font-label text-label-md text-light-on-surface"
          >
            Теориялық материал мәтіні
          </label>
          <button
            type="button"
            disabled={loadingField !== null}
            onClick={() => handleGenerateAI('theory')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container transition-colors duration-state-change ease-state-change disabled:opacity-50 cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-sm whitespace-nowrap">
              {loadingField === 'theory' ? 'Құрылуда...' : 'ЖИ арқылы құру'}
            </span>
          </button>
        </div>
        <textarea
          id="edit-theory-input"
          rows={4}
          value={theory}
          onChange={(e) => setTheory(e.target.value)}
          className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
        />
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-1">
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary cursor-pointer hover:bg-light-surface-container">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              upload_file
            </span>
            <span className="font-label text-label-md">Дәріс файлын жүктеу (.pdf, .docx)</span>
            <input type="file" accept=".pdf,.doc,.docx,.txt" className="hidden" onChange={handleTheoryFileChange} />
          </label>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {theoryFile ? `Ағымдағы файл: ${theoryFile}` : 'Файл таңдалмаған'}
          </span>
        </div>
      </div>

      {/* Practical Editor */}
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <label
            htmlFor="edit-practical-input"
            className="font-label text-label-md text-light-on-surface"
          >
            Практикалық тапсырма шарты
          </label>
          <button
            type="button"
            disabled={loadingField !== null}
            onClick={() => handleGenerateAI('practical')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container transition-colors duration-state-change ease-state-change disabled:opacity-50 cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-sm whitespace-nowrap">
              {loadingField === 'practical' ? 'Құрылуда...' : 'ЖИ арқылы құру'}
            </span>
          </button>
        </div>
        <textarea
          id="edit-practical-input"
          rows={3}
          value={practical}
          onChange={(e) => setPractical(e.target.value)}
          className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
        />
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-1">
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary cursor-pointer hover:bg-light-surface-container">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              attach_file
            </span>
            <span className="font-label text-label-md">Үлгі файл жүктеу (.blend, .png)</span>
            <input type="file" className="hidden" onChange={handlePracticalFileChange} />
          </label>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {practicalFile ? `Үлгі файл: ${practicalFile}` : 'Үлгі файл таңдалмаған'}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
        <button
          type="button"
          onClick={onClose}
          className="px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
        >
          <span className="font-label text-label-lg whitespace-nowrap">Бас тарту</span>
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
            save
          </span>
          <span className="font-label text-label-lg whitespace-nowrap">Сақтау және жариялау</span>
        </button>
      </div>
    </article>
  );
}
