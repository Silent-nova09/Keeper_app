import React, { useState } from "react";
import { MdAdd } from "react-icons/md";

function CreateArea(props) {
  const [note, setNote] = useState({
    title: "",
    content: "",
    history: "",
    pinned: false,
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setNote((prevNote) => {
      return {
        ...prevNote,
        [name]: value,
      };
    });
  }

  function submitNote(event) {
    props.onAdd({
      ...note,
      id: Date.now(),
      // createdAt: Date.now()
    });
    setNote({
      title: "",
      content: "",
      history: "",
      pinned: false,
    });
    event.preventDefault();
  }

  return (
    <div>
      <form>
        <input
          name="title"
          onChange={handleChange}
          value={note.title}
          placeholder="Title"
        />
        <textarea
          name="content"
          onChange={handleChange}
          value={note.content}
          placeholder="Take a note..."
          rows="3"
        />
        <button onClick={submitNote}>
          <MdAdd size={24} />
        </button>
      </form>
    </div>
  );
}

export default CreateArea;
