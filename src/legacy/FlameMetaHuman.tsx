import "@google/model-viewer";
import { useEffect, useRef, useState } from "react";
import {
  SsoError,
  type MetaHumanEditorHandle,
  type MetaHumanPreview,
  type MetaHumanSession,
  type MetaHumanState,
  type Skull,
  type UserPhoto,
} from "@alliumcloud/avatar-sso-internal";
import sso from "@/config/sso.config";

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        src?: string;
        "camera-controls"?: boolean;
        "auto-rotate"?: boolean;
      };
    }
  }
}

const MAX_PHOTOS = 5;

const message = (e: unknown) =>
  e instanceof SsoError
    ? `${e.message}${e.code ? ` [${e.code}]` : ""}`
    : e instanceof Error
      ? e.message
      : String(e);

/** exercises sso.metahuman end to end: create / open / resume, preview, save, edit, end */
const FlameMetaHuman = () => {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [photos, setPhotos] = useState<UserPhoto[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [hairId, setHairId] = useState<string | null>(null);
  const [skulls, setSkulls] = useState<Skull[]>([]);
  const [name, setName] = useState("");

  const [session, setSession] = useState<MetaHumanSession | null>(null);
  const [state, setState] = useState<MetaHumanState | null>(null);
  const [preview, setPreview] = useState<MetaHumanPreview | null>(null);
  const [editor, setEditor] = useState<MetaHumanEditorHandle | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [log, setLog] = useState<string[]>([]);
  const editorRef = useRef<HTMLDivElement>(null);

  const note = (line: string) =>
    setLog((l) => [`${new Date().toLocaleTimeString()}  ${line}`, ...l].slice(0, 50));

  const run = async (label: string, fn: () => Promise<void>) => {
    setBusy(label);
    try {
      await fn();
    } catch (e) {
      note(`✗ ${label}: ${message(e)}`);
    } finally {
      setBusy(null);
    }
  };

  const loadAll = () =>
    run("load", async () => {
      setAvailable(await sso.metahuman.available());
      setPhotos((await sso.photoGetAll()).data);
      setSkulls((await sso.skullGetAll()).filter((s) => s.editable));
      const s = await sso.metahuman.resume();
      if (s) attach(s, "resumed");
    });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => void loadAll(), []);

  /** follow a session: state on every change, preview whenever the head changes */
  const attach = (s: MetaHumanSession, how: string) => {
    session?.detach();
    setSession(s);
    setPreview(null);
    note(`${how} session ${s.id}`);
    let headModified: number | undefined;
    s.onChange((st) => {
      setState(st);
      const m = st.job.files.find((f) => f.name === "head.glb")?.modified;
      if (st.job.glbReady && m !== headModified) {
        headModified = m;
        s.preview().then(setPreview, (e) => note(`✗ preview: ${message(e)}`));
      }
    });
  };

  const togglePhoto = (id: string) =>
    setSelected((sel) =>
      sel.includes(id)
        ? sel.filter((x) => x !== id)
        : sel.length < MAX_PHOTOS
          ? [...sel, id]
          : sel,
    );

  const upload = (files: FileList | null) =>
    run("upload", async () => {
      for (const f of Array.from(files ?? [])) await sso.photoUpload(f);
      setPhotos((await sso.photoGetAll()).data);
    });

  const create = () =>
    run("create", async () => {
      const s = await sso.metahuman.create({
        photos: selected,
        hair: hairId ?? undefined,
        name: name.trim() || undefined,
      });
      attach(s, "created");
    });

  const open = (skull: Skull) =>
    run("open", async () => attach(await sso.metahuman.open(skull.id), `opened “${skull.name}” →`));

  const save = () =>
    run("save", async () => {
      const saved = await session!.save(name.trim() || undefined);
      note(`✓ saved “${saved.name}” as skull ${saved.skullId}`);
      setSkulls((await sso.skullGetAll()).filter((s) => s.editable));
    });

  const edit = () =>
    run("edit", async () => {
      const handle = await session!.edit(editorRef.current!);
      setEditor(handle);
      note("✓ editor streaming");
    });

  const closeEditor = () =>
    run("close editor", async () => {
      await editor?.close();
      setEditor(null);
    });

  const end = () =>
    run("end", async () => {
      await editor?.close();
      setEditor(null);
      await session!.end();
      note("session ended");
    });

  const phase = state?.phase;
  const live = !!session && phase !== "ended" && phase !== "failed";
  const headReady = phase === "ready" || phase === "editing" || phase === "building";

  return (
    <section style={{ border: "1px solid var(--border)", padding: 16 }}>
      <h2>MetaHuman (sso.metahuman)</h2>
      <p>
        Available:{" "}
        {available === null ? "…" : available ? "yes" : "no (Content Delivery not enabled)"}{" "}
        <button disabled={!!busy} onClick={loadAll}>
          Reload
        </button>
      </p>

      {!live && (
        <>
          <h3>1. New head from photos</h3>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            disabled={!!busy}
            onChange={(e) => {
              void upload(e.target.files);
              e.target.value = "";
            }}
          />
          <ul style={{ display: "flex", flexWrap: "wrap", gap: 8, padding: 0, listStyle: "none" }}>
            {photos.map((p) => {
              const on = selected.includes(p.id);
              return (
                <li key={p.id} style={{ width: 96, textAlign: "center" }}>
                  <img
                    src={p.url}
                    alt=""
                    onClick={() => togglePhoto(p.id)}
                    style={{
                      width: 96,
                      height: 96,
                      objectFit: "cover",
                      cursor: "pointer",
                      outline: on ? "3px solid dodgerblue" : "none",
                    }}
                  />
                  {on && (
                    <label style={{ fontSize: 12 }}>
                      <input
                        type="radio"
                        name="hair"
                        checked={hairId === p.id}
                        onChange={() => setHairId(p.id)}
                      />
                      hair
                    </label>
                  )}
                </li>
              );
            })}
          </ul>
          <input placeholder="name (optional)" value={name} onChange={(e) => setName(e.target.value)} />{" "}
          <button disabled={!!busy || !selected.length || available === false} onClick={create}>
            Create from {selected.length} photo(s)
          </button>

          <h3>2. Or edit a saved head</h3>
          {skulls.length === 0 && <p>No editable MetaHuman skulls.</p>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {skulls.map((s) => (
              <button key={s.id} disabled={!!busy} onClick={() => open(s)}>
                <img src={s.previewUrl} alt="" width={64} height={64} style={{ display: "block" }} />
                {s.name}
              </button>
            ))}
          </div>
        </>
      )}

      {session && state && (
        <>
          <h3>Session {session.id}</h3>
          <p>
            <b>{state.phase}</b> — {state.label}
            {state.error && <span style={{ color: "crimson" }}> ({state.error.reason})</span>}
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button disabled={!!busy || phase !== "ready"} onClick={save}>
              Save
            </button>
            <button disabled={!!busy || !headReady || !!editor} onClick={edit}>
              {state.error ? "Retry editor" : "Edit in MetaHuman editor"}
            </button>
            <button disabled={!!busy || !editor} onClick={closeEditor}>
              Close editor
            </button>
            <button disabled={!!busy || !live} onClick={end}>
              End session
            </button>
            {busy && <span>… {busy}</span>}
          </div>
          {preview && (
            <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
              <model-viewer
                src={preview.model}
                camera-controls
                auto-rotate
                style={{ width: 320, height: 320, background: "#222" }}
              />
              {preview.image && <img src={preview.image} alt="" width={320} height={320} />}
            </div>
          )}
        </>
      )}

      <div
        ref={editorRef}
        style={{
          width: "100%",
          height: editor || phase === "building" ? 640 : 0,
          marginTop: 12,
          background: "#000",
          position: "relative",
        }}
      />

      <pre style={{ fontSize: 12, maxHeight: 200, overflow: "auto" }}>{log.join("\n")}</pre>
    </section>
  );
};

export default FlameMetaHuman;
