"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState<any[]>([]);
  const [title, setTitle] = useState("");

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  // const fetchNotes = async () => {
  //   const res = await fetch(`${API_URL}/notes`);
  //   setNotes(await res.json());
  // };

  // const addNote = async () => {
  //   await fetch(`${API_URL}/notes`, {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ title }),
  //   });
  //   setTitle("");
  //   fetchNotes();
  // };


const fetchNotes = async () => {
  const res = await fetch("/api/notes");
  setNotes(await res.json());
};

const addNote = async () => {
  await fetch("/api/notes", {
    method: "POST",
    body: JSON.stringify({ title }),
    headers: { "Content-Type": "application/json" },
  });
  fetchNotes();
};


  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <main className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Dev Notes</h1>

      <input
        className="border p-2 w-full mb-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New note..."
      />

      <button
        className="bg-blue-500 text-white w-full py-2"
        onClick={addNote}
      >
        Add Note
      </button>

      <ul className="mt-4 space-y-2">
        {notes.map((note, i) => (
          <li key={i} className="border p-2">
            {note.title}
          </li>
        ))}
      </ul>
    </main>
  );
}


