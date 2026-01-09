import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';
import { MovieLayout } from '@/movies/layouts/MovieLayout';
import { HomePage } from '@/movies/page/home/HomePage';
import { NotFound } from '@/movies/page/NotFound/NotFound';

//* carga peresoza - Layout
const MoviePage = lazy(() => import('@/movies/page/movie/MoviePage'));

export const appRouter = createBrowserRouter([
	{
		path: '/',
		element: <MovieLayout />,
		children: [
			{
				path: '/',
				element: <HomePage />,
			},
			{
				path: '/movie/:idSlug',
				element: <MoviePage />,
			},
		],
	},
	{
		path: '*',
		element: <NotFound />,
	},
]);
