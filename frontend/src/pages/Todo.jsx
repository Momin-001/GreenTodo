import { useState, useEffect } from "react";
import api from "../api";
import Note from "../components/Note";
import Nav from "../components/Navbar";

function Todo() {
  const [notes, setNotes] = useState([]);
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");

  useEffect(() => {
    getNotes();
  }, []);

  const getNotes = () => {
    api
      .get("/api/notes/")
      .then((res) => res.data)
      .then((data) => {
        setNotes(data);
        console.log(data);
      })
      .catch((err) => alert(err));
  };

  const deleteNote = (id) => {
    api
      .delete(`/api/notes/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) alert("Note deleted!");
        else alert("Failed to delete note.");
        getNotes();
      })
      .catch((error) => alert(error));
  };

  const createNote = (e) => {
    e.preventDefault();
    api
      .post("/api/notes/", { content, title })
      .then((res) => {
        if (res.status === 201) alert("Note created!");
        else alert("Failed to make note.");
        getNotes();
        setTitle("");
        setContent("");
      })
      .catch((err) => alert(err));
  };

  return (
    <>
    <Nav/>
    <div className="bg-gradient-to-br from-green-100 to-white px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Notes Section */}
        <h2 className="text-3xl font-bold text-green-800 mb-6">Your Notes</h2>
        {notes.length === 0 ? (
          <p className="text-green-600 mb-6">No notes yet. Create one below!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            {notes.map((note) => (
              <Note note={note} onDelete={deleteNote} key={note.id} />
            ))}
          </div>
        )}

        {/* Create Note Form */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-green-700 mb-4">Create a New Note</h2>
          <form onSubmit={createNote} className="space-y-4">
            <div>
              <label htmlFor="title" className="block mb-1 text-green-800 font-medium">
                Title
              </label>
              <input
                type="text"
                id="title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-green-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            <div>
              <label htmlFor="content" className="block mb-1 text-green-800 font-medium">
                Content
              </label>
              <textarea
                id="content"
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-4 py-2 border border-green-300 rounded-md h-32 resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
              ></textarea>
            </div>

            <div>
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-semibold transition-transform transform hover:scale-105"
              >
                Submit Note
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </>

  );
}

export default Todo;
