import { useState } from 'react';
import type { InteractiveGame, InteractiveGameType } from '../types/course';

interface InteractiveGamesSectionProps {
  activeTopicId: number;
  activeTopicCode: string;
  games: InteractiveGame[];
  onAddGame: (game: InteractiveGame) => void;
  onPlayGame: (game: InteractiveGame) => void;
}

export function InteractiveGamesSection({
  activeTopicId,
  activeTopicCode,
  games,
  onAddGame,
  onPlayGame,
}: InteractiveGamesSectionProps) {
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [gameType, setGameType] = useState<InteractiveGameType>('Сәйкестендіру ойыны');
  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const visibleGames = games.filter((g) => g.topicId === activeTopicId);

  const handleAdd = () => {
    const cleanTitle = title.trim() || 'Жаңа интерактивті тапсырма';
    const cleanQuestion = question.trim() || 'Тапсырма шарты қосылды';
    const cleanAnswer = answer.trim() || 'Ctrl + R';

    let newGame: InteractiveGame = {
      id: `game-${Date.now()}`,
      topicId: activeTopicId,
      type: gameType,
      title: cleanTitle,
      description: `${cleanQuestion} (Жауабы: ${cleanAnswer})`,
      questionCountLabel: 'Жаңа қосылды',
      isNew: true,
    };

    if (gameType === 'Сәйкестендіру ойыны') {
      newGame = {
        ...newGame,
        pairs: [
          { id: 'np-1', prompt: cleanQuestion, match: cleanAnswer },
          { id: 'np-2', prompt: 'G', match: 'Жылжыту (Grab)' },
          { id: 'np-3', prompt: 'Tab', match: 'Edit Mode ауысу' },
        ],
      };
    } else if (gameType === 'Викторина ойыны') {
      newGame = {
        ...newGame,
        questions: [
          {
            id: 'nq-1',
            question: cleanQuestion,
            options: [cleanAnswer, 'Shift + A', 'Alt + Z', 'F12'],
            correctIndex: 0,
          },
        ],
      };
    } else if (gameType === 'Блиц-ойын (Дұрыс/Бұрыс)') {
      const normalized = cleanAnswer.toLowerCase();
      const isFalse = normalized.includes('бұрыс') || normalized === 'false' || normalized === 'жоқ';
      newGame = {
        ...newGame,
        blitzStatement: cleanQuestion,
        blitzAnswer: !isFalse,
      };
    } else {
      newGame = {
        ...newGame,
        puzzlePrompt: cleanQuestion,
        puzzleAnswer: cleanAnswer,
      };
    }

    onAddGame(newGame);
    setTitle('');
    setQuestion('');
    setAnswer('');
    setIsBuilderOpen(false);
  };

  return (
    <article className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md">
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
        <div className="flex items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-title-lg text-light-secondary"
            aria-hidden="true"
          >
            sports_esports
          </span>
          <h3 className="font-headline text-title-lg text-light-on-surface">
            3. Интерактивті тапсырмалар мен ойындар · {activeTopicCode}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setIsBuilderOpen((prev) => !prev)}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
            add_circle
          </span>
          <span className="font-label text-label-md whitespace-nowrap">Жаңа ойын құрастыру</span>
        </button>
      </header>

      {/* Teacher Game Builder Form */}
      {isBuilderOpen && (
        <div
          id="game-builder-panel"
          className="flex flex-col gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-low border border-light-primary"
        >
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-2">
            <h4 className="font-body text-title-md text-light-primary">
              Интерактивті ойын / тапсырма конструкторы
            </h4>
            <button
              type="button"
              onClick={() => setIsBuilderOpen(false)}
              aria-label="Конструкторды жабу"
              className="p-1 rounded text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="game-type-select"
                className="font-label text-label-md text-light-on-surface"
              >
                Ойын немесе тапсырма түрі
              </label>
              <select
                id="game-type-select"
                value={gameType}
                onChange={(e) => setGameType(e.target.value as InteractiveGameType)}
                className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
              >
                <option value="Сәйкестендіру ойыны">Сәйкестендіру ойыны (Перне — Қызмет)</option>
                <option value="Викторина ойыны">Викторина (Бір дұрыс жауап)</option>
                <option value="Блиц-ойын (Дұрыс/Бұрыс)">Блиц-ойын (Дұрыс / Бұрыс)</option>
                <option value="Терминдер пазлы">3D терминдер пазлы</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="game-title-input"
                className="font-label text-label-md text-light-on-surface"
              >
                Ойын атауы
              </label>
              <input
                id="game-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Мысалы: Edit Mode пернелер сайысы"
                className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1">
              <label
                htmlFor="game-question-input"
                className="font-label text-label-md text-light-on-surface"
              >
                Сұрақ немесе тапсырма шарты
              </label>
              <input
                id="game-question-input"
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Мысалы: Жиекті бөлу (Loop Cut) пернесі?"
                className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="game-answer-input"
                className="font-label text-label-md text-light-on-surface"
              >
                Дұрыс жауап / Жұп
              </label>
              <input
                id="game-answer-input"
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Мысалы: Ctrl + R"
                className="w-full px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={() => setIsBuilderOpen(false)}
              className="px-gutter-md py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
            >
              <span className="font-label text-label-md whitespace-nowrap">Бас тарту</span>
            </button>
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-1.5 px-gutter-lg py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                check
              </span>
              <span className="font-label text-label-md whitespace-nowrap">Тақырыпқа қосу</span>
            </button>
          </div>
        </div>
      )}

      {/* Interactive Games List */}
      <div id="interactive-games-list" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
        {visibleGames.length === 0 ? (
          <div className="md:col-span-2 p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant text-center font-body text-body-md text-light-on-surface-variant">
            {activeTopicCode} тақырыбы үшін интерактивті тапсырма әлі қосылмаған. «Жаңа ойын құрастыру» батырмасы арқылы қосыңыз.
          </div>
        ) : (
          visibleGames.map((game) => (
            <div
              key={game.id}
              className={`h-full flex flex-col justify-between gap-gutter-sm p-gutter-md rounded bg-light-surface-container-low border ${
                game.isNew ? 'border-light-primary' : 'border-light-outline-variant'
              }`}
            >
              <div className="flex flex-col gap-1">
                <span
                  className={`font-label text-label-sm ${
                    game.type === 'Викторина ойыны' ? 'text-light-tertiary' : 'text-light-primary'
                  }`}
                >
                  {game.type.toUpperCase()}
                </span>
                <h4 className="font-body text-title-md text-light-on-surface">{game.title}</h4>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {game.description}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                <span
                  className={`font-label text-label-sm tabular-nums ${
                    game.isNew ? 'text-success' : 'text-light-on-surface-variant'
                  }`}
                >
                  {game.questionCountLabel}
                </span>
                <button
                  type="button"
                  onClick={() => onPlayGame(game)}
                  className="text-light-primary hover:underline cursor-pointer"
                >
                  <span className="font-label text-label-md whitespace-nowrap">Ойнап көру</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </article>
  );
}
