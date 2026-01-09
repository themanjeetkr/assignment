import { useEffect, useState } from "react";
import NoteForm from "./Components/NoteForm";
import NoteList from "./Components/NoteList";
import Loader from "./Components/Loader";
import EmptyState from "./Components/EmptyState";

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  const addNote = (note) => {
    setNotes((prev) => [...prev, note]);
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <div className="app">
      <h1>Notes App</h1>

      <NoteForm addNote={addNote} />

      {loading ? (
        <Loader />
      ) : notes.length === 0 ? (
        <EmptyState />
      ) : (
        <NoteList notes={notes} deleteNote={deleteNote} />
      )}
    </div>
  );
}

export default App;
