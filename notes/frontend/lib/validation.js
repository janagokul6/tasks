export function validateTitle(title) {
  if (!title || title.trim().length === 0) {
    return { isValid: false, error: 'Title is required' };
  }
  if (title.length > 200) {
    return { isValid: false, error: 'Title too long' };
  }
  return { isValid: true, error: null };
}

export function validateContent(content) {
  if (content && content.length > 10000) {
    return { isValid: false, error: 'Content too long' };
  }
  return { isValid: true, error: null };
}

export function isValidNoteId(id) {
  return /^[a-f0-9]{24}$/.test(id);
}
