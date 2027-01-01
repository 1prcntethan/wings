import { useEffect, useState } from "react";
import { readDraft, draftKey } from "./sessiondraft.js";

export function useSessionDraft(uid) {
  const [draft, setDraft] = useState(() => readDraft(uid));
  useEffect(() => {
    function refresh(event) {
      if (!event?.key || event.key === draftKey(uid)) setDraft(readDraft(uid));
    }
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("wings-draft-cleared", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("wings-draft-cleared", refresh);
    };
  }, [uid]);
  return draft?.ownerUid === uid ? draft : null;
}
