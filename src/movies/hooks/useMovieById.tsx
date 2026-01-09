import { getMovie } from '@/movies/actions/get-movie.action';
import { useQuery } from '@tanstack/react-query';

export const useMovieById = (idSlug: string) => {
	return useQuery({
		queryKey: ['movie', idSlug],
		queryFn: () => getMovie(idSlug),
		staleTime: 1000 * 60 * 10,
	});
};
