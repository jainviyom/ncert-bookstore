import { Router } from 'express';
import { listClasses, listSubjects, getCatalogEntry } from '../lib/catalogStore.js';

export const catalogRouter = Router();

catalogRouter.get('/classes', (req, res) => {
  res.json({ classes: listClasses() });
});

catalogRouter.get('/classes/:classNumber/subjects', (req, res) => {
  const classNumber = Number(req.params.classNumber);
  res.json({ subjects: listSubjects(classNumber) });
});

catalogRouter.get('/catalog/:classNumber/:subjectSlug', (req, res) => {
  const classNumber = Number(req.params.classNumber);
  const { subjectSlug } = req.params;
  const entry = getCatalogEntry(classNumber, subjectSlug);
  if (!entry) {
    return res.status(404).json({ error: 'Not yet in our catalog for this class/subject' });
  }
  res.json(entry);
});
