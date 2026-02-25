'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { validateTitle, validateContent, isValidNoteId } from '@/lib/validation';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function EditNotePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loadState, setLoadState] = useState('loading');
  const [saveLoading, setSaveLoading] = useState(false);
  const [errMsg, setErrMsg] = useState(null);

  useEffect(() => {
    if (!id) {
      setLoadState('error');
      return;
    }

    if (!isValidNoteId(id)) {
      setLoadState('error');
      setErrMsg('Invalid note ID');
      return;
    }

    fetch(`${API}/notes/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error(r.statusText);
        return r.json();
      })
      .then((data) => {
        setTitle(data.title || '');
        setContent(data.content || '');
        setLoadState('done');
      })
      .catch(() => {
        setLoadState('error');
        setErrMsg('Failed to load note');
      });
  }, [id]);

  function submit(e) {
    e.preventDefault();
    setErrMsg(null);

    const titleVal = validateTitle(title);
    if (!titleVal.isValid) {
      setErrMsg(titleVal.error);
      return;
    }

    const contentVal = validateContent(content);
    if (!contentVal.isValid) {
      setErrMsg(contentVal.error);
      return;
    }

    setSaveLoading(true);
    fetch(`${API}/notes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: title.trim(), content: content.trim() }),
    })
      .then((r) => {
        if (!r.ok) return r.json().then((d) => { throw new Error(d.error || 'failed'); });
        router.push('/');
      })
      .catch((e) => {
        setErrMsg(e.message);
        setSaveLoading(false);
      });
  }

  return (
    <div className="max-w-[560px] mx-auto py-8 px-8">
      <h1 className="mb-2 text-[22px] font-semibold">Edit note</h1>
      <Link href="/" className="text-primary hover:underline inline-block mb-6">Back</Link>
      
      {loadState === 'loading' && <div className="text-muted">Loading...</div>}
      
      {loadState === 'error' && <div className="text-danger">{errMsg || 'Error loading note'}</div>}

      {loadState === 'done' && (
        <>
          {errMsg && <div className="text-danger mb-3 text-sm">{errMsg}</div>}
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
            <button type="submit" disabled={saveLoading} className="py-2.5 px-5 cursor-pointer bg-primary text-white border-0 rounded-md text-[15px] disabled:cursor-not-allowed">{saveLoading ? 'Saving…' : 'Update'}</button>
          </form>
        </>
      )}
    </div>
  );
}
