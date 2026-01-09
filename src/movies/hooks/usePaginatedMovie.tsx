import { useQuery } from '@tanstack/react-query';
import { getMoviesByPage } from '@/movies/actions/get-movies-by-page.action';

export const usePaginatedMovie = (page: number, limit: number, query?: string) => {
	return useQuery({
		queryKey: ['movies', { page, limit, query }],
		queryFn: () => getMoviesByPage(+page, +limit, query),
		staleTime: 1000 * 60 * 10,
	});
};
