import type { Criterion } from '../types/course';

interface CriteriaTableProps {
  criteria: Criterion[];
  onChangeCriteria: (updated: Criterion[]) => void;
}

export function CriteriaTable({ criteria, onChangeCriteria }: CriteriaTableProps) {
  const totalPoints = criteria.reduce((sum, item) => sum + (Number(item.points) || 0), 0);

  const handleFieldChange = (
    idx: number,
    field: 'name' | 'desc' | 'points',
    value: string
  ) => {
    const next = criteria.map((item, i) => {
      if (i !== idx) return item;
      if (field === 'points') {
        const parsed = parseInt(value, 10);
        return { ...item, points: Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(100, parsed)) };
      }
      return { ...item, [field]: value };
    });
    onChangeCriteria(next);
  };

  const handleAddRow = () => {
    const next: Criterion[] = [
      ...criteria,
      {
        id: `c-${Date.now()}`,
        name: 'Жаңа критерий',
        desc: 'Орындалу талабы',
        points: 10,
      },
    ];
    onChangeCriteria(next);
  };

  const handleRemoveRow = (idx: number) => {
    onChangeCriteria(criteria.filter((_, i) => i !== idx));
  };

  return (
    <div id="criteria-section" className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
            fact_check
          </span>
          <h4 className="font-body text-title-md text-light-on-surface">
            Тақырыпты бағалау критерийлері
          </h4>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <span
            id="criteria-total-badge"
            className={`font-label text-label-md px-2.5 py-0.5 rounded-full border tabular-nums ${
              totalPoints === 100
                ? 'bg-light-surface-container-high border-light-outline-variant text-light-primary'
                : 'bg-warning-container border-warning/30 text-on-warning-container'
            }`}
          >
            Барлығы: {totalPoints} балл
          </span>
          <button
            type="button"
            onClick={handleAddRow}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
              add
            </span>
            <span className="font-label text-label-sm whitespace-nowrap">Критерий қосу</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto border border-light-outline-variant rounded">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
              <th className="px-3 py-2 font-label text-label-md text-light-on-surface-variant w-10">
                №
              </th>
              <th className="px-3 py-2 font-label text-label-md text-light-on-surface-variant">
                Критерий атауы
              </th>
              <th className="px-3 py-2 font-label text-label-md text-light-on-surface-variant">
                Сипаттамасы
              </th>
              <th className="px-3 py-2 font-label text-label-md text-light-on-surface-variant w-24">
                Балл
              </th>
              <th className="px-3 py-2 font-label text-label-md text-light-on-surface-variant w-14">
                Өшіру
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant">
            {criteria.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-3 py-4 text-center font-body text-body-sm text-light-on-surface-variant"
                >
                  Критерийлер жоқ. «Критерий қосу» батырмасын басыңыз.
                </td>
              </tr>
            ) : (
              criteria.map((c, idx) => (
                <tr key={c.id}>
                  <td className="px-3 py-2 tabular-nums font-body text-body-sm text-light-on-surface-variant">
                    {idx + 1}
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={c.name}
                      aria-label={`Критерий атауы ${idx + 1}`}
                      onChange={(e) => handleFieldChange(idx, 'name', e.target.value)}
                      className="w-full px-2 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={c.desc}
                      aria-label={`Критерий сипаттамасы ${idx + 1}`}
                      onChange={(e) => handleFieldChange(idx, 'desc', e.target.value)}
                      className="w-full px-2 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-on-surface-variant focus:border-light-primary focus:outline-none"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={c.points}
                      aria-label={`Балл ${idx + 1}`}
                      onChange={(e) => handleFieldChange(idx, 'points', e.target.value)}
                      className="w-16 px-2 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest font-body text-body-sm text-light-primary tabular-nums focus:border-light-primary focus:outline-none"
                    />
                  </td>
                  <td className="px-3 py-2 text-center">
                    <button
                      type="button"
                      onClick={() => handleRemoveRow(idx)}
                      aria-label="Критерийді өшіру"
                      className="p-1 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-error cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
