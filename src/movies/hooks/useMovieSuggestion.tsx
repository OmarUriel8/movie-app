import { useQuery } from '@tanstack/react-query';
import { getMoviesSuggestionsAction } from '../actions/get-movies-suggestions.action';

export const useMovieSuggestion = (idSlug: string) => {
	return useQuery({
		queryKey: ['movie', 'suggestions', { idSlug }],
		queryFn: () => getMoviesSuggestionsAction(idSlug),
		staleTime: 1000 * 60 * 5,
	});
};
