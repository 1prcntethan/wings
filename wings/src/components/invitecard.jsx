import { useState } from "react";
import { inviteLink } from "../utilites/squadstats.js";

export function InviteCard({ code, squadName, canReset, busy, onReset }) {
  const [note, setNote] = useState("");
  const link = code ? inviteLink(code) : "";

  async function copyLink() {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setNote("Link copied.");
    } catch {
      setNote(link);
    }
  }

  async function shareLink() {
    if (!link) return;
    const payload = {
      title: "join my squad",
      text: `join ${squadName || "my squad"} on wings`,
      url: link,
    };
    if (typeof navigator.share === "function") {
      try {
        await navigator.share(payload);
        setNote("Invite shared.");
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    await copyLink();
  }

  return (
    <section className="squad-card" aria-label="Invite">
      <h2>invite</h2>
      <p className="squad-note">Anyone with this link or code can join. Only the owner can reset it.</p>
      <p className="squad-code">{code || "--------"}</p>
      <p className="squad-link">{link}</p>
      <div className="squad-actions">
        <button type="button" className="settings-button settings-button--quiet" onClick={copyLink} disabled={!code || busy}>
          copy link
        </button>
        <button type="button" className="settings-button settings-button--primary" onClick={shareLink} disabled={!code || busy}>
          share
        </button>
        {canReset && (
          <button type="button" className="settings-button settings-button--danger" onClick={onReset} disabled={busy}>
            reset code
          </button>
        )}
      </div>
      {note && <p className="squad-ok">{note}</p>}
    </section>
  );
}
