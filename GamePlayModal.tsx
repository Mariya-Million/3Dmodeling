import { useEffect, useMemo, useState } from 'react';
import type { InteractiveGame } from '../types/course';

interface GamePlayModalProps {
  game: InteractiveGame | null;
  onClose: () => void;
}

export function GamePlayModal({ game, onClose }: GamePlayModalProps) {
  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Matching state
  const [selectedPromptId, setSelectedPromptId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchErrorId, setMatchErrorId] = useState<string | null>(null);

  // Blitz / Puzzle state
  const [blitzChoice, setBlitzChoice] = useState<boolean | null>(null);
  const [puzzleInput, setPuzzleInput] = useState('');
  const [puzzleChecked, setPuzzleChecked] = useState<boolean | null>(null);

  useEffect(() => {
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
    setSelectedPromptId(null);
    setMatchedIds([]);
    setMatchErrorId(null);
    setBlitzChoice(null);
    setPuzzleInput('');
    setPuzzleChecked(null);
  }, [game?.id]);

  const shuffledMatches = useMemo(() => {
    if (!game?.pairs) return [];
    return [...game.pairs].sort((a, b) => a.match.localeCompare(b.match, 'kk'));
  }, [game]);

  if (!game) return null;

  const handleQuizOption = (idx: number) => {
    if (selectedOption !== null || !game.questions) return;
    setSelectedOption(idx);
    if (idx === game.questions[quizIndex].correctIndex) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuiz = () => {
    if (!game.questions) return;
    if (quizIndex + 1 >= game.questions.length) {
      setQuizFinished(true);
    } else {
      setQuizIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const handleMatchSelect = (matchPairId: string) => {
    if (!selectedPromptId || matchedIds.includes(matchPairId)) return;
    if (selectedPromptId === matchPairId) {
      setMatchedIds((prev) => [...prev, matchPairId]);
      setSelectedPromptId(null);
      setMatchErrorId(null);
    } else {
      setMatchErrorId(matchPairId);
      setTimeout(() => setMatchErrorId(null), 500);
    }
  };

  const isMatchingComplete =
    Boolean(game.pairs && game.pairs.length > 0 && matchedIds.length === game.pairs.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/40 p-gutter-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-lg flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm bg-light-surface-container-low">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-light-primary uppercase">
              {game.type}
            </span>
            <h3 id="game-modal-title" className="font-headline text-title-lg text-light-on-surface">
              {game.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Ойынды жабу"
            className="p-1.5 rounded text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          {/* 1. Matching Game */}
          {game.pairs && game.pairs.length > 0 && (
            <div className="flex flex-col gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Сол жақтағы пернені таңдап, оң жақтағы сәйкес қызметімен жұптаңыз.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-2">
                  {game.pairs.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    const isSelected = selectedPromptId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isMatched}
                        onClick={() => setSelectedPromptId(pair.id)}
                        className={`px-3 py-2.5 rounded border text-left font-label text-label-md transition-colors cursor-pointer ${
                          isMatched
                            ? 'bg-success-container border-success/40 text-on-success-container'
                            : isSelected
                            ? 'bg-light-primary text-light-on-primary border-light-primary'
                            : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                        }`}
                      >
                        {pair.prompt}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col gap-2">
                  {shuffledMatches.map((pair) => {
                    const isMatched = matchedIds.includes(pair.id);
                    const isWrong = matchErrorId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isMatched || !selectedPromptId}
                        onClick={() => handleMatchSelect(pair.id)}
                        className={`px-3 py-2.5 rounded border text-left font-body text-body-md transition-colors cursor-pointer disabled:cursor-default ${
                          isMatched
                            ? 'bg-success-container border-success/40 text-on-success-container'
                            : isWrong
                            ? 'bg-light-error-container border-light-error text-light-on-error-container'
                            : selectedPromptId
                            ? 'bg-light-surface-container-lowest border-light-primary/50 text-light-on-surface hover:bg-light-surface-container-low'
                            : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface-variant'
                        }`}
                      >
                        {pair.match}
                      </button>
                    );
                  })}
                </div>
              </div>

              {isMatchingComplete && (
                <div className="p-3 rounded bg-success-container text-on-success-container flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-md">
                    Тамаша! Барлық {game.pairs.length} жұп дұрыс сәйкестендірілді.
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setMatchedIds([]);
                      setSelectedPromptId(null);
                    }}
                    className="px-3 py-1 rounded bg-light-surface-container-lowest text-on-success-container font-label text-label-sm cursor-pointer"
                  >
                    Қайта ойнау
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 2. Quiz Game */}
          {game.questions && game.questions.length > 0 && (
            <div className="flex flex-col gap-gutter-md">
              {quizFinished ? (
                <div className="p-gutter-lg rounded bg-light-surface-container-low border border-light-outline-variant text-center flex flex-col items-center gap-gutter-sm">
                  <span className="font-headline text-headline-md text-light-primary tabular-nums">
                    Нәтиже: {quizScore} / {game.questions.length}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {quizScore === game.questions.length
                      ? 'Өте жақсы! Барлық сұрақтарға дұрыс жауап бердіңіз.'
                      : 'Жақсы талпыныс! Қажет болса тестті қайта тапсырып көріңіз.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizIndex(0);
                      setSelectedOption(null);
                      setQuizScore(0);
                      setQuizFinished(false);
                    }}
                    className="mt-2 px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container cursor-pointer"
                  >
                    Қайта өту
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-sm tabular-nums">
                    <span>
                      Сұрақ {quizIndex + 1} / {game.questions.length}
                    </span>
                    <span>Ұпай: {quizScore}</span>
                  </div>

                  <p className="font-headline text-title-md text-light-on-surface">
                    {game.questions[quizIndex].question}
                  </p>

                  <div className="flex flex-col gap-2">
                    {game.questions[quizIndex].options.map((opt, idx) => {
                      const isCorrect = idx === game.questions![quizIndex].correctIndex;
                      const isPicked = selectedOption === idx;
                      let optionStyle =
                        'bg-light-surface-container-low border-light-outline-variant text-light-on-surface hover:bg-light-surface-container';
                      if (selectedOption !== null) {
                        if (isCorrect) {
                          optionStyle =
                            'bg-success-container border-success text-on-success-container';
                        } else if (isPicked) {
                          optionStyle =
                            'bg-light-error-container border-light-error text-light-on-error-container';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={selectedOption !== null}
                          onClick={() => handleQuizOption(idx)}
                          className={`px-4 py-2.5 rounded border text-left font-body text-body-md transition-colors cursor-pointer disabled:cursor-default ${optionStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {selectedOption !== null && (
                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={handleNextQuiz}
                        className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container cursor-pointer"
                      >
                        {quizIndex + 1 >= game.questions.length ? 'Нәтижені көру' : 'Келесі сұрақ'}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* 3. Blitz Game (True/False) */}
          {game.blitzStatement !== undefined && (
            <div className="flex flex-col gap-gutter-md">
              <p className="font-headline text-title-md text-light-on-surface">
                {game.blitzStatement}
              </p>
              <div className="grid grid-cols-2 gap-gutter-md">
                <button
                  type="button"
                  onClick={() => setBlitzChoice(true)}
                  className={`py-3 rounded border font-label text-label-lg cursor-pointer ${
                    blitzChoice === true
                      ? game.blitzAnswer === true
                        ? 'bg-success-container border-success text-on-success-container'
                        : 'bg-light-error-container border-light-error text-light-on-error-container'
                      : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  Дұрыс
                </button>
                <button
                  type="button"
                  onClick={() => setBlitzChoice(false)}
                  className={`py-3 rounded border font-label text-label-lg cursor-pointer ${
                    blitzChoice === false
                      ? game.blitzAnswer === false
                        ? 'bg-success-container border-success text-on-success-container'
                        : 'bg-light-error-container border-light-error text-light-on-error-container'
                      : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  Бұрыс
                </button>
              </div>
              {blitzChoice !== null && (
                <p
                  className={`font-label text-label-md ${
                    blitzChoice === game.blitzAnswer ? 'text-success' : 'text-light-error'
                  }`}
                >
                  {blitzChoice === game.blitzAnswer
                    ? 'Дұрыс жауап!'
                    : 'Қате жауап. Қайта тексеріп көріңіз.'}
                </p>
              )}
            </div>
          )}

          {/* 4. Term Puzzle / Custom Prompt */}
          {game.puzzlePrompt !== undefined && (
            <div className="flex flex-col gap-gutter-md">
              <p className="font-headline text-title-md text-light-on-surface">
                {game.puzzlePrompt}
              </p>
              <div className="flex flex-col sm:flex-row gap-gutter-sm">
                <input
                  type="text"
                  value={puzzleInput}
                  onChange={(e) => {
                    setPuzzleInput(e.target.value);
                    setPuzzleChecked(null);
                  }}
                  placeholder="Жауабыңызды енгізіңіз..."
                  className="flex-1 px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-light-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    const expected = (game.puzzleAnswer || '').trim().toLowerCase();
                    const actual = puzzleInput.trim().toLowerCase();
                    setPuzzleChecked(Boolean(expected && actual === expected));
                  }}
                  className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container cursor-pointer"
                >
                  Тексеру
                </button>
              </div>
              {puzzleChecked !== null && (
                <div
                  className={`p-3 rounded font-label text-label-md ${
                    puzzleChecked
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-warning-container text-on-warning-container'
                  }`}
                >
                  {puzzleChecked
                    ? 'Дұрыс! Жауап сәйкес келді.'
                    : `Дұрыс жауап үлгісі: ${game.puzzleAnswer}`}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
