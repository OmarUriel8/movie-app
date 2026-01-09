import type { Movie } from './movie.interface';

export interface MovieSuggestionsResponse {
	status: string;
	status_message: string;
	data: Data;
	'@meta': Meta;
}

export interface Meta {
	server_time: number;
	server_timezone: string;
	api_version: number;
	execution_time: string;
}

export interface Data {
	movie_count: number;
	movies: Movie[];
}
