import { useTranslation } from 'react-i18next';
import type { ProjectStatus } from '../data/projects';
import { cx } from '../utils/cx';

const TONES: Record<ProjectStatus, { dot: string; text: string }> = {
  concept: { dot: 'bg-fog-400', text: 'text-fog-200' },
  planned: { dot: 'bg-fog-200', text: 'text-fog-100' },
  development: { dot: 'bg-amber-300', text: 'text-amber-200' },
  beta: { dot: 'bg-sky-300', text: 'text-sky-200' },
  live: { dot: 'bg-accent', text: 'text-accent' },
};

/** Le statut est toujours exprimé en texte (pas uniquement par la couleur). */
export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { t } = useTranslation();
  const tone = TONES[status];
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 rounded-full border border-ink-500 px-3 py-1 text-xs font-medium',
        tone.text,
      )}
    >
      <span className={cx('h-1.5 w-1.5 rounded-full', tone.dot)} aria-hidden="true" />
      {t(`ecosystem.status.${status}`)}
    </span>
  );
}
