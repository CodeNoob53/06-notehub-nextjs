import axios from 'axios';
import type { NewNote, Note } from '@/types/note';

export interface FetchNotesParams {
  page: number;
  perPage?: number;
  search?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});

export async function fetchNotes({
  page,
  perPage = 12,
  search = '',
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const response = await api.get<FetchNotesResponse>('/notes', {
    params: {
      page,
      perPage,
      ...(search.trim() !== '' && { search: search.trim() }),
    },
  });

  return response.data;
}

export async function createNote(newNote: NewNote): Promise<Note> {
  const response = await api.post<Note>('/notes', newNote);

  return response.data;
}

export async function deleteNote(noteId: Note['id']): Promise<Note> {
  const response = await api.delete<Note>(`/notes/${noteId}`);

  return response.data;
}

export async function fetchNoteById(noteId: Note['id']): Promise<Note> {
  const response = await api.get<Note>(`/notes/${noteId}`);

  return response.data;
}
