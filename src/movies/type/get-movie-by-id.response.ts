import type { Cast } from './movie.interface';

export interface MovieByIdResponse {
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
	movie: MovieDetail;
}

export interface MovieDetail {
	id: number;
	url: string;
	imdb_code: string;
	title: string;
	title_english: string;
	title_long: string;
	slug: string;
	year: number;
	rating: number;
	runtime: number;
	genres: string[];
	like_count: number;
	description_intro: string;
	description_full: string;
	yt_trailer_code: string;
	language: string;
	mpa_rating: string;
	background_image: string;
	background_image_original: string;
	small_cover_image: string;
	medium_cover_image: string;
	large_cover_image: string;
	cast: Cast[];
	date_uploaded: Date;
	date_uploaded_unix: number;
}
