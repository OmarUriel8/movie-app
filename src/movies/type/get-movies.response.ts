import type { Movie } from './movie.interface';

export interface MovieResponse {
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
	total_page: number;
	limit: number;
	page_number: number;
	movies?: Movie[];
}
