import { useEffect, useState, type RefObject } from 'react';
import type { StudentGrade } from '../types/course';

interface GradingPanelProps {
  topicCode: string;
  grades: StudentGrade[];
  isUnlocked: boolean;
  pinInputRef: RefObject<HTMLInputElement | null>;
  onUnlock: () => void;
  onLock: () => void;
  onSaveGrades: (updatedGrades: StudentGrade[]) => void;
}

const TEACHER_PIN = '1234';

export function GradingPanel({
  topicCode,
  grades,
  isUnlocked,
  pinInputRef,
  onUnlock,
  onLock,
  onSaveGrades,
}: GradingPanelProps) {
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState(false);
  const [localGrades, setLocalGrades] = useState<StudentGrade[]>(grades);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setLocalGrades(grades);
    setSavedNotice(false);
  }, [grades, topicCode]);

  const handleUnlockSubmit = () => {
    if (pin.trim() === TEACHER_PIN) {
      setPinError(false);
      setPin('');
      onUnlock();
    } else {
      setPinError(true);
    }
  };

  const handleScoreChange = (studentId: string, val: string) => {
    const parsed = parseInt(val, 10);
    const clamped = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(100, parsed));
    setLocalGrades((prev) =>
      prev.map((g) => (g.id === studentId ? { ...g, score: clamped } : g))
    );
    setSavedNotice(false);
  };

  const handleSave = () => {
    onSaveGrades(localGrades);
    setSavedNotice(true);
  };

  return (
    <div
      id="teacher-grading-box"
      className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-light-outline-variant"
    >
      {!isUnlocked ? (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                aria-hidden="true"
              >
                lock
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-lg text-light-on-surface">
                  Бағалау журналы студенттерден жасырылған
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Ашу үшін оқытушы PIN-кодын енгізіңіз (әдепкі: 1234)
                </span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-sm shrink-0">
              <input
                ref={pinInputRef}
                type="password"
                id="grading-pin-input"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (pinError) setPinError(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleUnlockSubmit();
                  }
                }}
                placeholder="PIN-код"
                aria-label="Оқытушы PIN-коды"
                className="w-28 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md tabular-nums focus:border-light-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={handleUnlockSubmit}
                className="shrink-0 inline-flex items-center gap-1 px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span className="font-label text-label-md whitespace-nowrap">Ашу</span>
              </button>
            </div>
          </div>
          {pinError && (
            <span className="font-body text-body-sm text-light-error">
              PIN-код қате. Әдепкі код: 1234
            </span>
          )}
        </>
      ) : (
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h4 className="font-body text-title-md text-light-on-surface">
              Осы тақырып бойынша студенттерді бағалау (ВТ-21 · {topicCode})
            </h4>
            <div className="flex items-center gap-gutter-sm">
              {savedNotice && (
                <span className="font-label text-label-md text-success">Бағалар сақталды</span>
              )}
              <button
                type="button"
                onClick={onLock}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
                  visibility_off
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">Жасыру</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto border border-light-outline-variant rounded">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="px-3 py-2 font-label text-label-md text-light-on-surface-variant">
                    Студент
                  </th>
                  <th className="px-3 py-2 font-label text-label-md text-light-on-surface-variant">
                    Жіберілген файл
                  </th>
                  <th className="px-3 py-2 font-label text-label-md text-light-on-surface-variant">
                    Балл (0–100)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {localGrades.map((student) => (
                  <tr key={student.id}>
                    <td className="px-3 py-2 font-body text-body-md text-light-on-surface">
                      {student.name}
                    </td>
                    <td className="px-3 py-2 font-body text-body-sm text-light-primary">
                      {student.fileName}
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={student.score}
                        aria-label={`${student.name} балы`}
                        onChange={(e) => handleScoreChange(student.id, e.target.value)}
                        className="w-20 px-2 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-md tabular-nums focus:border-light-primary focus:outline-none"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              className="shrink-0 inline-flex items-center gap-1.5 px-gutter-lg py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                done_all
              </span>
              <span className="font-label text-label-lg whitespace-nowrap">Бағаларды сақтау</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
