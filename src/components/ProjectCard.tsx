import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Project } from '../data/projects';
import { useTranslatedList } from '../hooks/useTranslatedList';
import { safeExternalUrl } from '../utils/projects';
import { Icon } from './Icon';
import { StatusBadge } from './StatusBadge';

interface ProjectCardProps {
  project: Project;
  /** Version courte (accueil) : sans panneau de détails. */
  compact?: boolean;
}

export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const base = `ecosystem.projects.${project.id}`;
  const features = useTranslatedList<string>(`${base}.features`);
  const panelId = `project-${project.id}-details`;
  const href = safeExternalUrl(project.url);

  return (
    <article
      id={`project-${project.id}`}
      className={compact ? 'card flex h-full flex-col' : 'card card-interactive flex h-full flex-col'}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="icon-tile">
          <Icon name={project.icon} />
        </span>
        <StatusBadge status={project.status} />
      </div>

      <h3 className="mt-6 text-xl font-semibold tracking-tight text-fog-50">{project.name}</h3>
      <p className="mt-1 text-xs uppercase tracking-wider text-fog-400">
        {t(`common.categories.${project.category}`)}
      </p>
      <p className="mt-4 text-fog-300">{t(`${base}.tagline`)}</p>

      {!compact && (
        <>
          <div id={panelId} hidden={!open} className="mt-6 border-t border-ink-600 pt-6">
            <p className="text-sm leading-relaxed text-fog-200">{t(`${base}.description`)}</p>

            {features.length > 0 && (
              <>
                <h4 className="mt-6 text-xs font-medium uppercase tracking-wider text-fog-400">
                  {t('ecosystem.card.features')}
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-fog-200">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {project.plannedHost && (
              <p className="mt-6 text-xs text-fog-400">
                {t('ecosystem.card.plannedAddress')} :{' '}
                <span className="font-mono text-fog-200">{project.plannedHost}</span>
              </p>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
            <button
              type="button"
              className="inline-flex items-center gap-2 text-sm font-medium text-fog-50 transition-colors hover:text-accent"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? t('ecosystem.card.hideDetails') : t('ecosystem.card.showDetails')}
              <Icon name="chevronDown" className={open ? 'h-4 w-4 rotate-180' : 'h-4 w-4'} />
            </button>

            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
              >
                {t('ecosystem.card.visit', { name: project.name })}
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </a>
            ) : (
              <span className="text-xs text-fog-400">{t('ecosystem.card.unavailable')}</span>
            )}
          </div>
        </>
      )}
    </article>
  );
}
