import { movieApi } from '../api/movie.api';
import type { MovieResponse } from '../type/get-movies.response';

const BASE_URL = import.meta.env.VITE_API_URL;

export const getMoviesByPage = async (
	page: number,
	limit: number = 20,
	query?: string
) => {
	if (isNaN(page)) {
		page = 1;
	}

	if (isNaN(limit)) {
		limit = 20;
	}

	const { data } = await movieApi.get<MovieResponse>(`${BASE_URL}/list_movies.json`, {
		params: {
			page: page,
			limit: limit,
			query_term: query,
		},
	});

	data.data.total_page = Math.ceil(data.data.movie_count / limit);
	return data;
};
