import { useState } from 'react';

interface HeaderProps {
  isGradingUnlocked: boolean;
  onToggleGradingVisibility: () => void;
  topicCount: number;
  totalHours: number;
}

const COLLEGE_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrC7xYsUrMuKDubB2pPXC4RBamPrPwFW6tlS76O_jqj-16kmm6aQSiLuwwd2_5AfjJPx9tzHbUIlZmFbVAPSKWqUNjZugMxl9e_6CHcYt_YTsTY9VcVq4OKvnzdoAzUhDOQkLhJZIgUVc8wAzJMej6-vS3sK9v1JTz_jKVZoCtRvh5Fh88r3xsLq06ohaV6p5mgnpPXzQG3GjfeyAuSQfZmFDJxLBQszyDO-5hZeSHKBIufPuyRILGZajXI';

export function Header({
  isGradingUnlocked,
  onToggleGradingVisibility,
  topicCount,
  totalHours,
}: HeaderProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-3 flex flex-wrap items-center justify-between gap-gutter-md">
        {/* Brand Mark */}
        <div className="flex items-center gap-gutter-md">
          {!logoError ? (
            <img
              src={COLLEGE_LOGO_URL}
              alt="Бейнеу политехникалық колледжі логотипі"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-10 w-auto object-contain"
            />
          ) : (
            <div className="h-10 px-3 rounded bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-title-md">
              БПТК
            </div>
          )}
          <div className="hidden sm:block h-7 w-px bg-light-outline-variant" aria-hidden="true" />
          <div className="hidden sm:flex flex-col">
            <span className="font-label text-label-md text-light-primary">
              Үшөлшемді объекттерді модельдеу
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
              Blender 4.2 LTS · {totalHours} сағат
            </span>
          </div>
        </div>

        {/* Teacher Profile & Grading Lock */}
        <div className="flex items-center gap-gutter-md">
          <button
            id="grading-lock-btn"
            type="button"
            onClick={onToggleGradingVisibility}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:bg-light-surface-container transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
              {isGradingUnlocked ? 'lock_open' : 'lock'}
            </span>
            <span className="font-label text-label-md whitespace-nowrap">
              {isGradingUnlocked ? 'Бағалауды жасыру' : 'Бағалауды ашу'}
            </span>
          </button>

          <div className="flex items-center gap-gutter-sm">
            <div className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="font-label text-label-md">СМ</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-label text-label-md text-light-on-surface">
                Сарт Мария Теңелқызы
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Арнайы пән оқытушысы
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
