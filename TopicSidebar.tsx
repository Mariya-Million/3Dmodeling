import type { ChangeEvent } from 'react';
import type { Topic } from '../types/course';

interface TopicSidebarProps {
  topics: Topic[];
  activeTopicId: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectTopic: (id: number) => void;
  onOpenNewTopic: () => void;
  onImportFile: (e: ChangeEvent<HTMLInputElement>) => void;
  onMoveTopic: (index: number, direction: -1 | 1) => void;
  onEditTopic: (id: number) => void;
}

export function TopicSidebar({
  topics,
  activeTopicId,
  searchQuery,
  onSearchChange,
  onSelectTopic,
  onOpenNewTopic,
  onImportFile,
  onMoveTopic,
  onEditTopic,
}: TopicSidebarProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const totalHours = topics.reduce((sum, t) => sum + (Number(t.hours) || 0), 0);

  const visibleTopics = topics
    .map((topic, originalIndex) => ({ topic, originalIndex }))
    .filter(({ topic }) => {
      if (!normalizedQuery) return true;
      return (
        topic.title.toLowerCase().includes(normalizedQuery) ||
        topic.code.toLowerCase().includes(normalizedQuery)
      );
    });

  return (
    <aside className="lg:col-span-4 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col overflow-hidden">
      <div className="p-gutter-md border-b border-light-outline-variant flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h1 className="font-headline text-title-lg text-light-on-surface">Пән тақырыптары</h1>
          <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-light-surface-container-high border border-light-outline-variant text-light-primary tabular-nums shrink-0">
            {totalHours} сағ
          </span>
        </div>

        {/* Search Topics */}
        <div className="relative">
          <span
            className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            id="topic-search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Тақырыпты іздеу (Т-01...Т-24)"
            aria-label="Тақырыпты іздеу"
            className="w-full pl-9 pr-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
          />
        </div>

        {/* Teacher: Add New Topic & Import File Buttons */}
        <div className="flex items-center gap-gutter-sm">
          <button
            id="add-topic-btn"
            type="button"
            onClick={onOpenNewTopic}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              add
            </span>
            <span className="font-label text-label-md whitespace-nowrap">Жаңа тақырып</span>
          </button>

          <label
            className="shrink-0 inline-flex items-center justify-center gap-1 px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low cursor-pointer transition-colors duration-state-change ease-state-change"
            title="Тақырыптар тізімін файлдан жүктеу (.txt, .csv)"
          >
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              upload_file
            </span>
            <span className="font-label text-label-md whitespace-nowrap">Файл</span>
            <input type="file" accept=".txt,.csv" className="hidden" onChange={onImportFile} />
          </label>
        </div>
      </div>

      {/* Scrollable 24-Topic List */}
      <div id="topic-list" className="divide-y divide-light-outline-variant max-h-[680px] overflow-y-auto">
        {visibleTopics.length === 0 ? (
          <div className="p-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">
            Іздеу бойынша тақырып табылмады.
          </div>
        ) : (
          visibleTopics.map(({ topic, originalIndex }) => {
            const isActive = topic.id === activeTopicId;

            let badgeClass = 'bg-light-surface-container text-light-on-surface-variant';
            if (topic.statusType === 'success') {
              badgeClass = 'bg-success-container text-on-success-container';
            } else if (topic.statusType === 'warning') {
              badgeClass = 'bg-warning-container text-on-warning-container';
            }

            return (
              <div
                key={topic.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectTopic(topic.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectTopic(topic.id);
                  }
                }}
                className={`w-full text-left px-gutter-md py-3 flex items-center justify-between gap-gutter-sm cursor-pointer transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? 'bg-light-surface-container-low ring-1 ring-inset ring-light-primary/35'
                    : 'hover:bg-light-surface-container-low'
                }`}
              >
                <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-label text-label-sm text-light-primary tabular-nums">
                      {topic.code} · {topic.hours} сағ
                    </span>
                    <span
                      className={`font-label text-label-sm px-2 py-0.5 rounded-full ${badgeClass} tabular-nums`}
                    >
                      {topic.status}
                    </span>
                  </div>
                  <span className="font-label text-label-md text-light-on-surface">
                    {topic.title}
                  </span>
                </div>

                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    disabled={originalIndex === 0}
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoveTopic(originalIndex, -1);
                    }}
                    aria-label={`${topic.code} жоғары жылжыту`}
                    className="p-1 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_upward
                    </span>
                  </button>
                  <button
                    type="button"
                    disabled={originalIndex === topics.length - 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      onMoveTopic(originalIndex, 1);
                    }}
                    aria-label={`${topic.code} төмен жылжыту`}
                    className="p-1 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_downward
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditTopic(topic.id);
                    }}
                    aria-label={`${topic.code} өңдеу`}
                    className="p-1 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      edit
                    </span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
