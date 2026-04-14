import NoteForm from '@/components/NoteForm/NoteForm';
import css from './CreateNote.module.css';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create new note',
  description: 'Create and add new note to your list',
  openGraph: {
    title: 'Create new note',
    description: 'Create and add new note to your list',
    url: 'https://08-zustand-wheat-kappa.vercel.app/notes/action/create',
    images: [
      {
        url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
        width: '1200',
        height: '630',
        alt: 'NoteHUB at GoIT',
      },
    ],
  },
};

function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}

export default CreateNote;
