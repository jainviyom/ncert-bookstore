import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';

export default function HomePage() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.getClasses().then((data) => setClasses(data.classes));
  }, []);

  useEffect(() => {
    if (!selectedClass) {
      setSubjects([]);
      setSelectedSubject('');
      return;
    }
    api.getSubjects(selectedClass).then((data) => setSubjects(data.subjects));
    setSelectedSubject('');
  }, [selectedClass]);

  function handleViewBook() {
    if (!selectedClass || !selectedSubject) return;
    navigate(`/book/${selectedClass}/${selectedSubject}`);
  }

  return (
    <div className="page home-page">
      <h1>Find Your NCERT Book</h1>
      <p>Select your class and subject as per the CBSE curriculum.</p>
      <div className="selector-form">
        <label>
          Class
          <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
            <option value="">Select class</option>
            {classes.map((c) => (
              <option key={c} value={c}>Class {c}</option>
            ))}
          </select>
        </label>
        <label>
          Subject
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            disabled={!selectedClass}
          >
            <option value="">Select subject</option>
            {subjects.map((s) => (
              <option key={s.subjectSlug} value={s.subjectSlug}>{s.subject}</option>
            ))}
          </select>
        </label>
        <button onClick={handleViewBook} disabled={!selectedClass || !selectedSubject}>
          View Book
        </button>
      </div>
    </div>
  );
}
