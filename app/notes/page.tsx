import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import NotesClient from './Notes.client';

// Notes change all the time, so render the list on every request instead of
// baking it into the build.
export const dynamic = 'force-dynamic';

export default async function Notes() {
  const queryClient = new QueryClient();

  // The key must match the first query of NotesClient: empty search, page 1.
  await queryClient.prefetchQuery({
    queryKey: ['notes', '', 1],
    queryFn: () => fetchNotes({ page: 1, search: '' }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
