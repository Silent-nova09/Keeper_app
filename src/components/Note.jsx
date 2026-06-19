import React, { useState } from "react";
import { MdEdit, MdDelete, MdDone } from "react-icons/md";

function Note(props) {
  const [editedNote, setEditedNote] = useState({
    title: props.title,
    content: props.content,
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setEditedNote((prevValue) => ({ ...prevValue, [name]: value }));
  }

  function handleClick() {
    props.onDelete(props.id);
  }

  return (
    <div className="note">
      {props.isEditing === props.id ? (
        <>
          <input
            name="title"
            value={editedNote.title}
            onChange={handleChange}
          />
          <textarea
            name="content"
            value={editedNote.content}
            onChange={handleChange}
          />
          <button onClick={() => props.onSave(props.id, editedNote)}>
            <MdDone size={24} />
          </button>
        </>
      ) : (
        <>
          <h1>
            {props.id + 1}. {props.title}
          </h1>
          <p>{props.content}</p>
          <button
            className={`pin-btn ${props.isPinned ? "pinned" : ""}`}
            onClick={() => props.onTogglePin(props.iD)}
          >
            📌
          </button>
          {props.onEdit && (
            <button onClick={() => props.onEdit(props.id)}>
              {" "}
              <MdEdit size={24} />{" "}
            </button>
          )}
          {props.onDelete && (
            <button onClick={handleClick}>
              <MdDelete size={24} />
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default Note;
