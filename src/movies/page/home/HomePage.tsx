import { CustomJumbotron } from '@/components/custom/CustomJumbotron';

import { useSearchParams } from 'react-router';
import { usePaginatedMovie } from '@/movies/hooks/usePaginatedMovie';
import { MovieGrid } from './components/MovieGrid';
import { CustomSpinner } from '@/components/custom/CustomSpinner';
import { CustomPagination } from '@/components/custom/CustomPagination';
import { useEffect } from 'react';
import { MovieSearch } from './components/MovieSearch';
import { SearchX } from 'lucide-react';

export const HomePage = () => {
	const [searchParams] = useSearchParams();
	const page = searchParams.get('page') ?? '1';
	const limit = searchParams.get('limit') ?? '20';
	const query = searchParams.get('query') ?? undefined;

	const { data: movies } = usePaginatedMovie(+page, +limit, query);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [movies]);

	if (!movies) {
		return <CustomSpinner />;
	}

	return (
		<div className="min-h-screen bg-background rounded-md">
			<div className="container mx-auto px-4 py-8">
				{/* banner */}
				<CustomJumbotron
					title="Catálogo de Películas"
					description="Descubre las mejores películas de todos los tiempos"
				/>
				{/**search */}
				<MovieSearch />

				{movies.data.movie_count === 0 && (
					<div className="w-full flex flex-col items-center justify-center py-10 text-center">
						<SearchX className="w-10 h-10 text-gray-400 mb-2" />
						<div>
							<p className="text-lg font-medium">No se encontraron peliculas</p>
							<p className="text-sm text-gray-500">Intenta buscando por otra cosa.</p>
						</div>
					</div>
				)}
				{/*grid */}
				<MovieGrid movies={movies.data.movies ?? []} />
				{/*paginador */}
				{movies.data.movie_count > 0 && (
					<CustomPagination totalPages={movies.data.total_page} />
				)}
			</div>
		</div>
	);
};
