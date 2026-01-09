import { movieApi } from '../api/movie.api';
import type { MovieSuggestionsResponse } from '../type/movie-suggestions.response';

export const getMoviesSuggestionsAction = async (
	idSlug: string
): Promise<MovieSuggestionsResponse> => {
	const { data } = await movieApi.get<MovieSuggestionsResponse>(
		'/movie_suggestions.json',
		{
			params: {
				movie_id: idSlug,
			},
		}
	);

	return data;
};
