import { useEffect, useState } from "react";
import React from "react";
import axios from "axios";
const App = () => {
  const [notes, setNotes] = useState([]);
  function readData() {
    axios.get("http://localhost:3000/api/notes").then((res) => {
      setNotes(res.data.notes);
    });
  }
  useEffect(() => {
    readData();
  }, []);
  function createData(e) {
    e.preventDefault();
    const { title, description } = e.target.elements;
    console.log(title.value, description.value);
    axios
      .post("http://localhost:3000/api/notes", {
        title: title.value,
        description: description.value,
      })
      .then((res) => {
        console.log(res.data);
        readData();
      });
  }
  function deleteData(noteid) {
    axios.delete("http://localhost:3000/api/notes/" + noteid).then((res) => {
      console.log(res.data);
      readData();
    });
  }
  function updateData(noteid) {
    const Title = prompt("Enter new Title...");
    if (Title === null) return;
    const Description = prompt("Enter description here...");
    if (Description === null) return;
    axios
      .patch("http://localhost:3000/api/notes/" + noteid, {
        title: Title,
        description: Description,
      })
      .then((res) => {
        console.log(res.data);
        alert("update note");
        readData();
      });
  }
  return (
    <div>
      <form className="form-data" onSubmit={createData}>
        <h1>Create Note📝</h1>
        <input type="text" placeholder="Enter Title..." name="title" />
        <textarea
          name="description"
          type="text"
          placeholder="Enter Description here..."
          rows="4"
          cols="24"
        ></textarea>
        <button>Create Note</button>
      </form>
      <div className="notes-container">
        {notes.map((noteData) => {
          return (
            <div className="note">
              <h1>{noteData.title}</h1>
              <p>{noteData.description}</p>
              <div className="btn">
                <button
                  className="del"
                  onClick={() => {
                    deleteData(noteData._id);
                  }}
                >
                  Delete
                </button>
                <button
                  className="edit"
                  onClick={() => {
                    updateData(noteData._id);
                  }}
                >
                  Edit
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
