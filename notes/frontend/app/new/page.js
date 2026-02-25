'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { validateTitle, validateContent } from '@/lib/validation';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function NewNote() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function submit(e) {
    e.preventDefault();
    setError(null);

    const titleVal = validateTitle(title);
    if (!titleVal.isValid) {
      setError(titleVal.error);
      return;
    }

    const contentVal = validateContent(content);
    if (!contentVal.isValid) {
      setError(contentVal.error);
      return;
    }

    setLoading(true);
    fetch(`${API}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: title.trim(), content: content.trim() }),
    })
      .then((r) => {
        const data = r.json();
        if (!r.ok) return data.then((d) => { throw new Error(d.error || r.statusText); });
        return data;
      })
      .then(() => router.push('/'))
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }

  return (
    <div className="max-w-[560px] mx-auto py-8 px-8">
      <h1 className="mb-2 text-[22px] font-semibold">New note</h1>
      <Link href="/" className="text-primary hover:underline inline-block mb-6">Back</Link>
      {error && <div className="text-danger mb-3 text-sm">{error}</div>}
      <form onSubmit={submit} className="flex flex-col gap-5">
        <div>
          <label className="block mb-1.5 text-sm font-medium">Title</label>
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            maxLength="200"
            className="w-full py-2.5 px-3 border border-gray-200 rounded-md bg-white text-[15px]" 
          />
          <small className="text-muted">{title.length}/200</small>
        </div>
        <div>
          <label className="block mb-1.5 text-sm font-medium">Content</label>
          <textarea 
            value={content} 
            onChange={(e) => setContent(e.target.value)} 
            maxLength="10000"
            rows={5} 
            className="w-full py-2.5 px-3 border border-gray-200 rounded-md bg-white text-[15px] resize-y" 
          />
          <small className="text-muted">{content.length}/10000</small>
        </div>
        <button type="submit" disabled={loading} className="py-2.5 px-5 cursor-pointer bg-primary text-white border-0 rounded-md text-[15px] disabled:cursor-not-allowed">{loading ? 'Saving…' : 'Save'}</button>
      </form>
    </div>
  );
}
