import { useState, useEffect } from "react";


//
// The markers below name requirements from README.md. They are here so the
// brief, your Issues, the agent and this file all use the same words for the
// same thing — nothing reads them, and you can move or delete them once the
// code they name exists.
//
// What lives here is your decision. The suggested tree in the README puts the
// entries, the selected entry and the modal flags in this file; that is one
// answer, not the answer.

// FR006 — Add Entry button.
// Something on the page opens the entry-creation modal, and whether that modal
// is open is held in state rather than in the DOM.

// FR012 — Load entries on startup.
// When the app first mounts, the entries already in localStorage are read and
// rendered. A refresh should show the same diary, not an empty one.

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [entries, setEntries] = useState([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState(null);

  useEffect(() => {
    const savedEntries = localStorage.getItem("diaryEntries");
    if (savedEntries !== null) {
      setEntries(JSON.parse(savedEntries));
    }
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (!hasLoaded) return;
    localStorage.setItem("diaryEntries", JSON.stringify(entries));
  }, [entries, hasLoaded]);

  function handleSubmit(event) {
    event.preventDefault();

    const fields = new FormData(event.currentTarget);
    const entry = {
      title: fields.get("title"),
      date: fields.get("date"),
      imageUrl: fields.get("imageUrl"),
      content: fields.get("content"),
    };

    if (Object.values(entry).some(value => !value?.trim())) {
      alert("Bitte fülle alle vier Felder aus.");
      return;
    }

    if (entries.some(savedEntry => savedEntry.date === entry.date)) {
      alert("Für dieses Datum gibt es schon einen Eintrag.");
      return;
    }

    setEntries(previous => [...previous, entry]);
    setIsOpen(false);
  }

  const sortedEntries = [...entries].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <main>
      <h1>Personal Diary</h1>
      <button onClick={() => setIsOpen(true)}>Add Entry</button>
      <ul>
        {sortedEntries.map(entry => (
          <li key={entry.date} className="mb-3 max-w-sm rounded-lg border p-4">
           <button
  type="button"
  className="block w-full text-left"
  onClick={() => setSelectedEntry(entry)}
>
  <img src={entry.imageUrl} alt="" />
  <span className="block font-semibold">{entry.title}</span>
  <span className="block">{entry.date}</span>
</button>
                </li>
        ))}
           </ul>
{isOpen && (
  <dialog
  ref={element => {
    
    if (element && !element.open) element.showModal();
  }}
  onClose={() => setIsOpen(false)}
>
  <form className="grid gap-3 p-4" onSubmit={handleSubmit}>
    <textarea name="content" />
  <label>
    Title
    <input name="title" />
  </label>
  <label>
  Datum
  <input name="date" type="date" required className="block rounded border p-2" />
</label>
<label>
  Bild-URL
  <input name="imageUrl" type="url" />
</label>
<button type="submit">Save Entry</button>
</form>
    <button onClick={() => setIsOpen(false)}>Close</button>
  </dialog>
)}
{selectedEntry && (
  <dialog
    className="m-auto max-w-lg rounded-lg p-6"
    aria-labelledby="entry-detail-title"
    ref={element => {
      if (element && !element.open) element.showModal();
    }}
    onClose={() => setSelectedEntry(null)}
  >
    <h2 id="entry-detail-title">{selectedEntry.title}</h2>
    <p>{selectedEntry.date}</p>
    <img src={selectedEntry.imageUrl} alt="" />
    <p className="whitespace-pre-wrap">{selectedEntry.content}</p>
    <button type="button" onClick={() => setSelectedEntry(null)}>
      Close
    </button>
  </dialog>
)}
    </main>
  )
}
