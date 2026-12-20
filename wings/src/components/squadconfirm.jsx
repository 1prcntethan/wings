export function SquadConfirm({ title, copy, confirmLabel, busy, onConfirm, onCancel }) {
  return (
    <div className="squad-sheet" role="dialog" aria-modal="true" aria-label={title}>
      <p>{title}</p>
      <p>{copy}</p>
      <div className="squad-actions">
        <button
          type="button"
          className="settings-button settings-button--quiet"
          onClick={onCancel}
          disabled={busy}
        >
          cancel
        </button>
        <button
          type="button"
          className="settings-button settings-button--danger-solid"
          onClick={onConfirm}
          disabled={busy}
        >
          {busy ? "saving..." : confirmLabel}
        </button>
      </div>
    </div>
  );
}
