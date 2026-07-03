import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const catalog = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'data', 'catalog.json'), 'utf-8')
);

export function listClasses() {
  return [...new Set(catalog.map((entry) => entry.classNumber))].sort((a, b) => a - b);
}

export function listSubjects(classNumber) {
  return catalog
    .filter((entry) => entry.classNumber === classNumber)
    .map((entry) => ({ subject: entry.subject, subjectSlug: entry.subjectSlug }));
}

export function getCatalogEntry(classNumber, subjectSlug) {
  return catalog.find(
    (entry) => entry.classNumber === classNumber && entry.subjectSlug === subjectSlug
  );
}

export function getChapter(bookCode, chapterNumber) {
  const entry = catalog.find((e) => e.bookCode === bookCode);
  if (!entry) return null;
  const chapter = entry.chapters.find((c) => c.chapterNumber === chapterNumber);
  if (!chapter) return null;
  return { entry, chapter };
}

export function availableCombos() {
  return catalog.map((entry) => ({
    classNumber: entry.classNumber,
    subject: entry.subject,
    subjectSlug: entry.subjectSlug,
  }));
}
