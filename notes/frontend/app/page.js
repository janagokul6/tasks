'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    setLoading(true);
    setErr(null);
    fetch(`${API}/notes`)
      .then((r) => {
        if (!r.ok) throw new Error(r.statusText);
        return r.json();
      })
      .then((data) => {
        setNotes(data);
      })
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, []);

  function handleDelete(id, e) {
    e.preventDefault();
    fetch(`${API}/notes/${id}`, { method: 'DELETE' })
      .then((r) => {
        if (!r.ok) throw new Error('delete failed');
        setNotes((prev) => prev.filter((n) => n._id !== id));
      })
      .catch((e) => setErr(e.message));
  }


  return (
    <div className="max-w-[640px] mx-auto py-8 px-4 sm:px-8">
      <h1 className="mb-2 text-[22px] font-semibold">Notes</h1>
      <Link href="/new" className="inline-block mb-7 py-2.5 px-[18px] bg-primary text-white rounded-md no-underline hover:no-underline">
        Add note
      </Link>
      <ul className="list-none">
        {notes.length === 0 && <li className="text-muted p-6 bg-white rounded-lg border border-gray-200">No notes yet.</li>}
        {notes.map((n) => (
          <li key={n._id} className="mb-3 p-[18px] bg-white border border-gray-200 rounded-lg">
            <div className="flex justify-between flex-wrap gap-3">
              <div className="flex-1 min-w-0">
                <Link href={`/edit/${n._id}`} className="text-primary hover:underline font-semibold text-[17px]">{n.title}</Link>
                {n.content && <p className="mt-1.5 text-muted text-sm leading-snug">{n.content}</p>}
              </div>
              <div className="flex gap-2 items-start">
                <Link href={`/edit/${n._id}`} className="py-1.5 px-3.5 border border-gray-200 rounded-md bg-white text-[#2d2d2d] hover:underline">Edit</Link>
                <button type="button" onClick={(e) => handleDelete(n._id, e)} className="py-1.5 px-3.5 border border-danger text-danger rounded-md cursor-pointer bg-transparent">Delete</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
