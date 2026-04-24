// React Query chosen to handle API caching out of the box.
// The categories list is stale-time: Infinity so the request fires at most once per session.
import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from '@/services/api';

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    staleTime: Infinity,
  });
}
