import { movieApi } from '../api/movie.api';
import type { MovieByIdResponse } from '../type/get-movie-by-id.response';

const BASE_URL = import.meta.env.VITE_API_URL;

export const getMovie = async (idSlug: string) => {
	const { data } = await movieApi.get<MovieByIdResponse>(
		`${BASE_URL}/movie_details.json`,
		{
			params: {
				movie_id: idSlug,
				with_cast: true,
			},
		}
	);
	console.log(data);
	return data.data.movie;
};
