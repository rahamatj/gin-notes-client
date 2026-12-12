import React, { useEffect, useRef, useState } from "react";

const routeFromHash = (hash) => {
  const match = hash.match(/^#\/notes\/([^/]+)\/(view|edit)$/);
  if (match) return { id: match[1], mode: match[2] };
  if (hash === "#/notes/new") return { id: null, mode: "new" };
  if (hash === "#/notes") return { id: null, mode: "list" };
  return { id: "launch", mode: "edit" };
};

function Icon({ name, className = "h-5 w-5" }) {
  const paths = {
    note: <><path d="M7 3h8l4 4v14H7z" /><path d="M15 3v5h5M10 12h6M10 16h6" /></>,
    plus: <path d="M12 5v14M5 12h14" />,
    close: <path d="M18 6 6 18M6 6l12 12" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z" />,
    back: <path d="m15 18-6-6 6-6" />,
    list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    archive: <><path d="M4 7h16v13H4zM3 4h18v3H3zM9 11h6" /></>,
    dots: <><circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" /></>,
    bell: <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />,
    quote: <path d="M10 11H5a2 2 0 0 0-2 2v4h5v-4h2zM21 11h-5a2 2 0 0 0-2 2v4h5v-4h2z" />,
    link: <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />,
    tasks: <path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />,
  };
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill={name === "grid" || name === "dots" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8">
      {paths[name]}
    </svg>
  );
}

function Sidebar({ open, onClose, onNew, filter, setFilter }) {
  const nav = [
    { id: "all", label: "All notes", icon: "note" },
    { id: "favorites", label: "Favorites", icon: "star" },
    { id: "recent", label: "Recent", icon: "clock" },
    { id: "archive", label: "Archive", icon: "archive" },
  ];
  return (
    <>
      <div className={`fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm lg:hidden ${open ? "" : "hidden"}`} onClick={onClose} />
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-black/[0.06] bg-paper px-4 py-5 transition-transform duration-300 lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`} aria-label="Main navigation">
        <div className="flex items-center justify-between px-2">
          <a href="#/notes" className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-600 text-white shadow-card"><Icon name="note" /></span>
            <span className="font-display text-xl font-bold tracking-tight">Notely</span>
          </a>
          <button type="button" aria-label="Close navigation" onClick={onClose} className="rounded-lg p-2 text-stone-500 hover:bg-stone-100 lg:hidden"><Icon name="close" /></button>
        </div>
        <button type="button" onClick={onNew} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-white shadow-card hover:bg-stone-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:ring-offset-2">
          <Icon name="plus" className="h-4 w-4" /> New note <kbd className="ml-auto rounded border border-white/20 px-1.5 py-0.5 text-[10px] text-white/70">⌘ K</kbd>
        </button>
        <nav className="mt-7 space-y-1" aria-label="Notes">
          {nav.map((item) => (
            <button key={item.id} type="button" onClick={() => setFilter(item.id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500 ${filter === item.id ? "bg-sage-100 font-semibold text-sage-700" : "font-medium text-stone-600 hover:bg-stone-100 hover:text-ink"}`}>
              <Icon name={item.icon} /> {item.label}
              {item.id === "all" && <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-xs text-sage-700">12</span>}
            </button>
          ))}
        </nav>
        <div className="mt-8">
          <div className="flex items-center justify-between px-3"><p className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-400">Notebooks</p><button type="button" aria-label="Add notebook" className="rounded-md p-1 text-stone-400 hover:bg-stone-100"><Icon name="plus" className="h-4 w-4" /></button></div>
          <div className="mt-2 space-y-1">
            {[["Personal", "bg-peach", "5"], ["Work", "bg-lavender", "4"], ["Ideas", "bg-sage-200", "3"]].map(([label, color, count]) => <button key={label} type="button" className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-stone-600 hover:bg-stone-100"><span className={`h-2.5 w-2.5 rounded-full ${color}`} />{label}<span className="ml-auto text-xs text-stone-400">{count}</span></button>)}
          </div>
        </div>
        <div className="mt-auto rounded-2xl border border-sage-100 bg-sage-50 p-3">
          <div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-peach text-sm font-bold">AM</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">Alex Morgan</p><p className="truncate text-xs text-stone-500">alex@example.com</p></div><button type="button" aria-label="Open account menu" className="rounded-lg p-1.5 text-stone-500 hover:bg-white"><Icon name="dots" className="h-4 w-4" /></button></div>
        </div>
      </aside>
    </>
  );
}

function Header({ query, setQuery, onOpenSidebar }) {
  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.06] bg-canvas/90 px-4 py-3 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1500px] items-center gap-3">
        <button type="button" aria-label="Open navigation" onClick={onOpenSidebar} className="rounded-lg p-2 text-stone-600 hover:bg-white lg:hidden"><Icon name="menu" /></button>
        <label className="relative min-w-0 flex-1 sm:max-w-md"><span className="sr-only">Search notes</span><Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} type="search" name="search" autoComplete="off" placeholder="Search your notes…" className="h-10 w-full rounded-xl border border-black/[0.08] bg-white pl-10 pr-14 text-sm shadow-sm placeholder:text-stone-400 focus:border-sage-500 focus:outline-none focus:ring-2 focus:ring-sage-500/20" /><kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-stone-200 bg-stone-50 px-1.5 py-0.5 text-[10px] text-stone-400">⌘ F</kbd></label>
        <div className="ml-auto flex items-center gap-1"><button type="button" aria-label="Notifications" className="relative rounded-lg p-2 text-stone-500 hover:bg-white"><Icon name="bell" /><span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-canvas bg-peach" /></button><button type="button" aria-label="Toggle theme" className="rounded-lg p-2 text-stone-500 hover:bg-white"><Icon name="sun" /></button></div>
      </div>
    </header>
  );
}

function NoteCard({ note, selected, onOpen, onToggleFavorite }) {
  const toneClasses = {
    sage: "border-sage-200 bg-[#EDF3EA] text-sage-700",
    orange: "border-orange-100 bg-[#FBEEE4] text-orange-700",
    violet: "border-violet-100 bg-[#F2EDF7] text-violet-700",
    sky: "border-sky-100 bg-[#EDF5F7] text-sky-700",
  };
  const theme = toneClasses[note.tone] || toneClasses.orange;
  return (
    <article className={`note-card rounded-2xl border p-5 shadow-card hover:shadow-soft ${theme} ${selected ? "ring-2 ring-sage-500 ring-offset-2 ring-offset-canvas" : ""}`}>
      <div className="flex items-start justify-between gap-3"><span className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide">{note.category}</span><button type="button" aria-label={note.favorite ? "Remove from favorites" : "Add to favorites"} onClick={() => onToggleFavorite(note.id)} className="rounded-lg p-1 hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"><Icon name="star" className={`h-4 w-4 ${note.favorite ? "fill-current" : ""}`} /></button></div>
      <h3 className="mt-5 font-display text-lg font-bold text-ink"><button type="button" onClick={() => onOpen(note.id)} className="text-left hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500">{note.title}</button></h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-stone-600">{note.summary}</p>
      <div className="mt-5 flex items-center justify-between text-xs text-stone-500"><span>{note.edited}</span><span className="flex items-center gap-1">{note.id === "launch" && <Icon name="tasks" className="h-3.5 w-3.5" />}{note.detail}</span></div>
    </article>
  );
}

function NotesPanel({ notes, selectedId, onOpen, onToggleFavorite, filter, query, loading }) {
  const visibleNotes = notes.filter((note) => {
    const matchesQuery = `${note.title} ${note.category} ${note.summary}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter !== "favorites" || note.favorite;
    return matchesQuery && matchesFilter;
  });
  return (
    <div>
      <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-lg font-bold">{filter === "favorites" ? "Favorites" : "Pinned"}</h2><button type="button" onClick={() => onOpen(null)} className="text-xs font-semibold text-sage-600 hover:text-sage-700">View all</button></div>
      {visibleNotes.length ? <div className="grid gap-4 sm:grid-cols-2">{visibleNotes.map((note) => <NoteCard key={note.id} note={note} selected={selectedId === note.id} onOpen={onOpen} onToggleFavorite={onToggleFavorite} />)}</div> : <div className="rounded-2xl border border-dashed border-stone-300 bg-white/50 px-6 py-12 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-stone-400"><Icon name="search" /></div><h3 className="mt-4 font-display font-bold">{loading ? "Loading notes…" : "No notes found"}</h3><p className="mt-1 text-sm text-stone-500">{loading ? "Connecting to your notes server." : "Try another search or create a new note."}</p></div>}
    </div>
  );
}

function FormattingToolbar({ editorRef, onChange }) {
  const command = (name, value = null) => {
    editorRef.current?.focus();
    if (name === "createLink") {
      const url = window.prompt("Paste a link…");
      if (url) document.execCommand(name, false, url);
    } else {
      document.execCommand(name, false, value);
    }
    onChange();
  };
  const buttonClass = "rounded-md px-2 py-1.5 text-sm text-stone-600 hover:bg-stone-100 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500";
  return (
    <div className="mt-5 flex flex-wrap items-center gap-1 border-y border-black/[0.06] py-2" aria-label="Text formatting">
      <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => command("bold")} aria-label="Bold" className={`${buttonClass} font-bold`}>B</button>
      <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => command("italic")} aria-label="Italic" className={`${buttonClass} italic`}>I</button>
      <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => command("underline")} aria-label="Underline" className={`${buttonClass} underline`}>U</button>
      <span className="mx-1 h-5 w-px bg-stone-200" />
      <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => command("insertUnorderedList")} aria-label="Bulleted list" className={buttonClass}><Icon name="list" className="h-4 w-4" /></button>
      <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => command("formatBlock", "blockquote")} aria-label="Quote" className={buttonClass}><Icon name="quote" className="h-4 w-4" /></button>
      <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => command("createLink")} aria-label="Add link" className={buttonClass}><Icon name="link" className="h-4 w-4" /></button>
      <span className="ml-auto hidden text-xs text-stone-400 sm:inline">Markdown supported</span>
    </div>
  );
}

function NoteEditor({ note, mode, onModeChange, onSave, onDelete, onBack, onToggleFavorite, onToast }) {
  const [title, setTitle] = useState(note?.title || "");
  const [status, setStatus] = useState(mode === "view" ? "Read-only view" : "Saved just now");
  const bodyRef = useRef(null);
  const editorRef = useRef(null);
  const saveTimer = useRef(null);
  const isView = mode === "view";

  useEffect(() => {
    setTitle(note?.title || "");
    if (bodyRef.current) bodyRef.current.innerHTML = note?.content || "";
    setStatus(mode === "view" ? "Read-only view" : mode === "new" ? "New draft" : "Saved just now");
  }, [note?.id, mode]);

  useEffect(() => () => window.clearTimeout(saveTimer.current), []);

  const scheduleSave = () => {
    setStatus("Saving…");
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => setStatus("Unsaved changes"), 650);
  };

  const save = async () => {
    try {
      await onSave({ title: title.trim() || "Untitled note", content: bodyRef.current?.innerHTML || "" });
      setStatus("Saved just now");
    } catch {
      setStatus("Save failed");
    }
  };

  const deleteNote = async () => {
    if (!note || !window.confirm(`Delete "${note.title}"? This cannot be undone.`)) return;
    try {
      await onDelete(note.id);
      setStatus("Note deleted");
    } catch (error) {
      onToast(`Delete failed: ${error.message}`);
      setStatus("Delete failed");
    }
  };

  if (!note && mode !== "new") return <section className="rounded-2xl border border-black/[0.07] bg-paper p-8 text-sm text-stone-500">Select a note to view or edit.</section>;

  return (
    <section className="rounded-2xl border border-black/[0.07] bg-paper shadow-soft" aria-label="Note editor">
      <div className="flex items-center justify-between border-b border-black/[0.06] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2"><button type="button" aria-label="Back to notes" onClick={onBack} className="mr-1 rounded-lg p-1.5 text-stone-500 hover:bg-stone-100"><Icon name="back" className="h-4 w-4" /></button><span className="h-2 w-2 rounded-full bg-sage-500" /><span className="text-xs font-medium text-stone-500" aria-live="polite">{status}</span></div>
        <div className="flex items-center gap-1">
          {isView ? <button type="button" onClick={() => onModeChange("edit")} className="rounded-lg bg-ink px-3 py-2 text-xs font-semibold text-white hover:bg-stone-700">Edit note</button> : <button type="button" onClick={save} className="rounded-lg bg-ink px-3 py-2 text-xs font-semibold text-white hover:bg-stone-700">Save</button>}
          {note && <button type="button" onClick={deleteNote} className="rounded-lg px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Delete note</button>}
          {note && <button type="button" aria-label={note.favorite ? "Remove current note from favorites" : "Add current note to favorites"} onClick={() => onToggleFavorite(note.id)} className={`rounded-lg p-2 hover:bg-stone-100 ${note.favorite ? "text-sage-600" : "text-stone-400"}`}><Icon name="star" className={`h-4 w-4 ${note.favorite ? "fill-current" : ""}`} /></button>}
          <button type="button" aria-label="More note actions" onClick={() => onToast("More actions coming soon")} className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-ink"><Icon name="dots" className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="px-5 pb-5 pt-6 sm:px-8 sm:pb-8">
        <div className="mb-5 flex items-center gap-2"><span className="rounded-full bg-sage-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-sage-700">{note?.category || "Personal"}</span><span className="text-xs text-stone-400">•</span><span className="text-xs text-stone-400">{mode === "new" ? "New note" : note?.edited}</span></div>
        <label htmlFor="note-title" className="sr-only">Note title</label>
        <input id="note-title" name="title" type="text" autoComplete="off" value={title} readOnly={isView} placeholder={mode === "new" ? "Untitled note" : ""} onChange={(event) => { setTitle(event.target.value); scheduleSave(); }} className={`w-full border-0 bg-transparent font-display font-bold tracking-tight text-ink placeholder:text-stone-300 focus:outline-none focus:ring-0 ${isView ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`} />
        {!isView && <FormattingToolbar editorRef={editorRef} onChange={scheduleSave} />}
        <div ref={(node) => { bodyRef.current = node; editorRef.current = node; }} className={`editor-content mt-6 text-[15px] leading-7 text-stone-700 focus:outline-none ${isView ? "select-text" : ""}`} contentEditable={!isView} role="textbox" aria-label="Note body" aria-multiline="true" spellCheck="true" suppressContentEditableWarning onInput={scheduleSave} />
        <div className="mt-6 flex items-center gap-2 border-t border-black/[0.06] pt-4"><span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"># launch</span><span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"># product</span><button type="button" aria-label="Add tag" onClick={() => onToast("Add a tag")} className="rounded-full p-1 text-stone-400 hover:bg-stone-100"><Icon name="plus" className="h-4 w-4" /></button></div>
      </div>
    </section>
  );
}

function App() {
  const [notes, setNotes] = useState([]);
  const [loadingNotes, setLoadingNotes] = useState(true);
  const [notesError, setNotesError] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [route, setRoute] = useState(() => routeFromHash(window.location.hash));
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);
  const selectedNote = notes.find((note) => note.id === route.id) || null;

  useEffect(() => {
    const onHashChange = () => setRoute(routeFromHash(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    if (!window.location.hash) window.location.hash = "#/notes/launch/edit";
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    let active = true;
    setLoadingNotes(true);
    setNotesError("");
    fetch("/api/notes")
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || `Request failed (${response.status})`);
        return result;
      })
      .then((loadedNotes) => {
        if (active) setNotes(loadedNotes);
      })
      .catch((error) => {
        if (active) setNotesError(error.message);
      })
      .finally(() => {
        if (active) setLoadingNotes(false);
      });
    return () => { active = false; };
  }, [loadAttempt]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        startNewNote();
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "f") {
        event.preventDefault();
        document.querySelector('input[name="search"]')?.focus();
      }
      if (event.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2200);
  };

  const goTo = (id, mode) => {
    const hash = mode === "new" ? "#/notes/new" : `#/notes/${id}/${mode}`;
    if (window.location.hash === hash) setRoute(routeFromHash(hash));
    else window.location.hash = hash;
  };

  const startNewNote = () => {
    goTo(null, "new");
    setSidebarOpen(false);
    showToast("New note created");
  };

  const toggleFavorite = async (id) => {
    const note = notes.find((item) => item.id === id);
    if (!note) return;
    try {
      const response = await fetch(`/api/notes/${encodeURIComponent(id)}/favorite`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ favorite: !note.favorite }),
      });
      const updatedNote = await response.json();
      if (!response.ok) throw new Error(updatedNote.error || `Request failed (${response.status})`);
      setNotes((current) => current.map((item) => item.id === id ? updatedNote : item));
      showToast(note.favorite ? "Removed from favorites" : "Added to favorites");
    } catch (error) {
      showToast(`Favorite update failed: ${error.message}`);
    }
  };

  const saveNote = async ({ title, content }) => {
    try {
      const isNew = route.mode === "new";
      const response = await fetch(isNew ? "/api/notes" : `/api/notes/${encodeURIComponent(route.id)}`, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      const savedNote = await response.json();
      if (!response.ok) throw new Error(savedNote.error || `Request failed (${response.status})`);
      if (isNew) {
        setNotes((current) => [savedNote, ...current]);
        goTo(savedNote.id, "view");
      } else {
        setNotes((current) => current.map((note) => note.id === savedNote.id ? savedNote : note));
      }
      showToast(`Saved “${title}”`);
    } catch (error) {
      showToast(`Save failed: ${error.message}`);
      throw error;
    }
  };

  const deleteNote = async (id) => {
    const response = await fetch(`/api/notes/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!response.ok) {
      let message = `Request failed (${response.status})`;
      try {
        const result = await response.json();
        message = result.error || message;
      } catch {
        // The delete endpoint returns no body on success.
      }
      throw new Error(message);
    }
    setNotes((current) => current.filter((note) => note.id !== id));
    showToast("Note deleted");
    backToNotes();
  };

  const backToNotes = () => {
    window.location.hash = "#/notes";
    setRoute({ id: null, mode: "list" });
  };

  return (
    <>
      <a href="#main-content" className="fixed left-4 top-4 z-[60] -translate-y-20 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white transition-transform focus:translate-y-0">Skip to content</a>
      <div className="flex min-h-screen">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} onNew={startNewNote} filter={filter} setFilter={(value) => { setFilter(value); showToast(`${value === "all" ? "All notes" : value} selected`); }} />
        <main id="main-content" className="min-w-0 flex-1">
          <Header query={query} setQuery={setQuery} onOpenSidebar={() => setSidebarOpen(true)} />
          <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div><p className="mb-1 text-sm font-medium text-sage-600">Good morning, Alex</p><h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Your notes</h1><p className="mt-2 text-sm text-stone-500">Capture what matters. Find it when you need it.</p></div>
              <div className="flex items-center gap-2"><button type="button" aria-label="Grid view" className="rounded-lg bg-ink p-2 text-white"><Icon name="grid" className="h-4 w-4" /></button><button type="button" aria-label="List view" className="rounded-lg p-2 text-stone-400 hover:bg-white"><Icon name="list" className="h-4 w-4" /></button><div className="ml-1 h-6 w-px bg-stone-200" /><button type="button" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-stone-600 hover:bg-white">Last edited<Icon name="back" className="h-4 w-4 -rotate-90" /></button></div>
            </div>
            <section className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)]">
              <div>
                {notesError && <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">Could not load notes: {notesError}<button type="button" onClick={() => setLoadAttempt((attempt) => attempt + 1)} className="ml-3 font-semibold underline">Retry</button></div>}
                <NotesPanel notes={notes} selectedId={route.id} onOpen={(id) => id ? goTo(id, "view") : setFilter("all")} onToggleFavorite={toggleFavorite} filter={filter} query={query} loading={loadingNotes} />
              </div>
              <NoteEditor key={`${route.id || "new"}-${route.mode}`} note={selectedNote} mode={route.mode} onModeChange={(mode) => goTo(route.id, mode)} onSave={saveNote} onDelete={deleteNote} onBack={backToNotes} onToggleFavorite={toggleFavorite} onToast={showToast} />
            </section>
          </div>
        </main>
      </div>
      <div className={`pointer-events-none fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 rounded-xl bg-ink px-4 py-3 text-sm font-medium text-white shadow-soft transition-[opacity,transform] duration-200 ${toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}

export default App;
