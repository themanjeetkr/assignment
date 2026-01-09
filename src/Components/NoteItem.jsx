function NoteItem({ note, deleteNote }) {
  return (
    <div className="note">
      <h3>{note.title}</h3>
      <p>{note.description}</p>
      <button onClick={() => deleteNote(note.id)}>Delete</button>
    </div>
  );
}

export default NoteItem;
