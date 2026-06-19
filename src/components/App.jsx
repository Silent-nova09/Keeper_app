import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";
import HistoryPage from "./HistoryPage";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [isEditingId, setIsEditingId] = useState(null);

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("keeper_notes"));
    if (savedNotes) setNotes(savedNotes);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function editNote(id) {
    setIsEditingId(id);
  }

  function addNote(newNote) {
    setNotes((prevNotes) => {
      return [...prevNotes, { ...newNote, history: [] }];
    });
  }

  function deleteNote(id) {
    setNotes((prevNotes) => {
      return prevNotes.filter((noteItem, index) => {
        return index !== id;
      });
    });
  }

  function saveNote(id, updatedNote) {
    setNotes((prevNotes) => {
      return prevNotes.map((noteItem, index) => {
        if (index === id) {
          const newHistory = noteItem.history ? [...noteItem.history] : [];
          if (noteItem.content !== updatedNote.content) {
            newHistory.unshift(noteItem.content);
          }
          return {
            ...updatedNote,
            history: newHistory.slice(0, 5),
          };
        }
        return noteItem;
      });
    });
    setIsEditingId(null);
  }

  function togglePin(ind) {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === ind ? { ...note, pinned: !note.pinned } : note,
      ),
    );
  }

  const orderedNotes = [...notes].sort((a, b) => {
    if (a.pinned === b.pinned) return 0;
    return a.pinned ? -1 : 1;
  });

  return (
    <div>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <CreateArea onAdd={addNote} />
              {orderedNotes.map((noteItem, index) => (
                <Note
                  key={index}
                  id={index}
                  iD={noteItem.id}
                  title={noteItem.title}
                  content={noteItem.content}
                  onDelete={deleteNote}
                  onEdit={editNote}
                  isEditing={isEditingId}
                  onSave={saveNote}
                  onTogglePin={togglePin}
                  isPinned={noteItem.pinned}
                />
              ))}
            </>
          }
        />
        <Route path="/history" element={<HistoryPage notes={notes} />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
