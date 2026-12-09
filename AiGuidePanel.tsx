import { useEffect, useState } from 'react';
import type { Topic } from '../types/course';

interface AiGuidePanelProps {
  isOpen: boolean;
  topic: Topic;
  onClose: () => void;
}

export function AiGuidePanel({ isOpen, topic, onClose }: AiGuidePanelProps) {
  const [steps, setSteps] = useState<string[]>([]);
  const [loadingSteps, setLoadingSteps] = useState(false);
  const [stepsError, setStepsError] = useState<string | null>(null);

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loadingAsk, setLoadingAsk] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);

  const defaultSteps = [
    `1-қадам: ${topic.practicalFile} үлгі файлын ашып, негізгі пернелерді (${topic.shortcuts}) дайындаңыз.`,
    `2-қадам: ${topic.practical}`,
    '3-қадам: Outliner панелінде нысандарды реттеп, Ctrl + S арқылы .blend форматында сақтаңыз.',
  ];

  useEffect(() => {
    setSteps([]);
    setStepsError(null);
    setAnswer(null);
    setAskError(null);
    setQuestion('');
  }, [topic.id]);

  if (!isOpen) return null;

  const handleGenerateAiSteps = async () => {
    setLoadingSteps(true);
    setStepsError(null);
    try {
      const res = await fetch('/api/ai/guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: topic.code,
          title: topic.title,
          practical: topic.practical,
          practicalFile: topic.practicalFile,
          shortcuts: topic.shortcuts,
        }),
      });
      const data = (await res.json()) as { steps?: string[]; error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'ЖИ нұсқаулығын алу сәтсіз аяқталды.');
      }
      if (data.steps && data.steps.length > 0) {
        setSteps(data.steps);
      }
    } catch (err) {
      setStepsError(err instanceof Error ? err.message : 'ЖИ қызметімен байланыс қатесі.');
    } finally {
      setLoadingSteps(false);
    }
  };

  const handleAskQuestion = async () => {
    const q = question.trim();
    if (!q) return;
    setLoadingAsk(true);
    setAskError(null);
    try {
      const res = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          code: topic.code,
          title: topic.title,
          theory: topic.theory,
          practical: topic.practical,
          shortcuts: topic.shortcuts,
        }),
      });
      const data = (await res.json()) as { answer?: string; error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Сұраққа жауап алу мүмкін болмады.');
      }
      setAnswer(data.answer || '');
      setQuestion('');
    } catch (err) {
      setAskError(err instanceof Error ? err.message : 'ЖИ қызметімен байланыс қатесі.');
    } finally {
      setLoadingAsk(false);
    }
  };

  const displaySteps = steps.length > 0 ? steps : defaultSteps;

  return (
    <div
      id="ai-guide-panel"
      className="flex flex-col gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-low border border-light-primary"
    >
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-2">
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
            auto_awesome
          </span>
          <h4 className="font-body text-title-md text-light-primary">
            ЖИ-көмекші: {topic.code} тапсырмасына нұсқаулық
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loadingSteps}
            onClick={handleGenerateAiSteps}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container transition-colors duration-state-change ease-state-change disabled:opacity-50 cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-sm whitespace-nowrap">
              {loadingSteps ? 'Дайындалуда...' : 'ЖИ кеңейтілген қадамдары'}
            </span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Нұсқаулықты жабу"
            className="p-1 rounded text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      </div>

      {stepsError && (
        <div
          role="alert"
          className="px-3 py-2 rounded bg-light-error-container text-light-on-error-container font-body text-body-sm"
        >
          {stepsError}
        </div>
      )}

      <ol className="flex flex-col gap-2 list-decimal list-inside">
        {displaySteps.map((step, idx) => (
          <li key={idx} className="font-body text-body-md text-light-on-surface">
            {step}
          </li>
        ))}
      </ol>

      {askError && (
        <div
          role="alert"
          className="px-3 py-2 rounded bg-light-error-container text-light-on-error-container font-body text-body-sm"
        >
          {askError}
        </div>
      )}

      {answer && (
        <div className="p-3 rounded bg-light-surface-container-lowest border border-light-outline-variant">
          <p className="font-body text-body-md text-light-on-surface whitespace-pre-line">{answer}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm pt-1">
        <input
          type="text"
          id="ai-question-input"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAskQuestion();
            }
          }}
          placeholder="Мысалы: Жиектерді қалай тегістеймін?"
          aria-label="ЖИ-ға қосымша сұрақ"
          className="flex-1 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
        />
        <button
          type="button"
          disabled={loadingAsk || !question.trim()}
          onClick={handleAskQuestion}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change disabled:opacity-50 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
            send
          </span>
          <span className="font-label text-label-md whitespace-nowrap">
            {loadingAsk ? 'Күте тұрыңыз...' : 'Нұсқау сұрау'}
          </span>
        </button>
      </div>
    </div>
  );
}
