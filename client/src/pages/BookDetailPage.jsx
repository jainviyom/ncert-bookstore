import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api.js';
import { useCart } from '../context/CartContext.jsx';
import ChapterRow from '../components/ChapterRow.jsx';

export default function BookDetailPage() {
  const { classNumber, subjectSlug } = useParams();
  const [entry, setEntry] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [addingKey, setAddingKey] = useState(null);
  const { refreshCart } = useCart();

  useEffect(() => {
    setEntry(null);
    setNotFound(false);
    api
      .getCatalogEntry(classNumber, subjectSlug)
      .then(setEntry)
      .catch(() => setNotFound(true));
  }, [classNumber, subjectSlug]);

  async function handleAddChapter(chapterNumber) {
    setAddingKey(chapterNumber);
    try {
      await api.addToCart(entry.bookCode, chapterNumber);
      await refreshCart();
    } finally {
      setAddingKey(null);
    }
  }

  async function handleAddFullBook() {
    setAddingKey('full-book');
    try {
      for (const chapter of entry.chapters) {
        await api.addToCart(entry.bookCode, chapter.chapterNumber);
      }
      await refreshCart();
    } finally {
      setAddingKey(null);
    }
  }

  if (notFound) {
    return (
      <div className="page">
        <h2>Not yet in our catalog</h2>
        <p>We don't have Class {classNumber} for this subject yet. Try Class 10 Mathematics, Class 9 Science, Class 8 Science, or Class 6 Science/Mathematics.</p>
        <Link to="/">Back to search</Link>
      </div>
    );
  }

  if (!entry) return <div className="page">Loading…</div>;

  return (
    <div className="page">
      <h1>Class {entry.classNumber} — {entry.bookTitle}</h1>
      <p className="mock-note">Demo pricing shown below — NCERT PDFs are free to download from ncert.nic.in.</p>
      <button onClick={handleAddFullBook} disabled={addingKey === 'full-book'}>
        {addingKey === 'full-book' ? 'Adding…' : 'Add Full Book to Cart'}
      </button>
      <table className="chapter-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Chapter</th>
            <th>PDF</th>
            <th>Price</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {entry.chapters.map((chapter) => (
            <ChapterRow
              key={chapter.chapterNumber}
              chapter={chapter}
              adding={addingKey === chapter.chapterNumber || addingKey === 'full-book'}
              onAdd={() => handleAddChapter(chapter.chapterNumber)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
