function Note({ note, onDelete }) {
  const formattedDate = new Date(note.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="bg-white shadow-md rounded-lg p-6 flex flex-col justify-between h-full">
      <div>
        <h3 className="text-xl font-semibold text-green-700 mb-2">{note.title}</h3>
        <p className="text-green-900 mb-4 whitespace-pre-line">{note.content}</p>
      </div>
      <div className="flex items-center justify-between text-sm text-green-600">
        <span>{formattedDate}</span>
        <button
          onClick={() => onDelete(note.id)}
          className="text-red-600 hover:text-red-800 font-semibold transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Note;
