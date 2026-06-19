import React from "react";
import Note from "./Note";

function HistoryPage(props) {
  return (
    <div className="history-container">
      {props.notes.map((noteItem) => {
        return (
          noteItem.history &&
          noteItem.history.map((versionContent, index) => {
            return (
              <Note
                key={index}
                id={index}
                title={`${noteItem.title} (V.${index + 1})`}
                content={versionContent}
                onDelete={null}
                onEdit={null}
              />
            );
          })
        );
      })}
    </div>
  );
}

export default HistoryPage;
