import ui from './ui.module.css';

/** Skeleton shown while a hub page loads: the coloured opening and the rows below it. */
export function HubSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Carregando" style={{ padding: 16 }}>
      <span className={ui.skeleton} style={{ height: 216, borderRadius: 32 }} />
      <div style={{ display: 'grid', gap: 8, marginTop: 32 }}>
        {Array.from({ length: rows }, (_, i) => (
          <span key={i} className={ui.skeleton} style={{ height: 82, borderRadius: 24 }} />
        ))}
      </div>
    </div>
  );
}
