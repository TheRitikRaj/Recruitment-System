// Builds a full URL for a file served by the backend (e.g. uploaded resumes).
// Works whether the stored value is already a full URL (old link-based
// applications) or a relative path like /uploads/resumes/xyz.pdf.
export const fileUrl = (value) => {
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const serverBase = apiBase.replace(/\/api\/?$/, '');
  return `${serverBase}${value}`;
};
