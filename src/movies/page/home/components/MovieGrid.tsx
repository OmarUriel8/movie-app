import type { Movie } from '@/movies/type/movie.interface';
import { MovieGridCard } from './MovieGridCard';

interface Props {
	movies: Movie[];
}

export const MovieGrid = ({ movies }: Props) => {
	return (
		<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
			{movies.map((movie) => {
				return <MovieGridCard key={movie.id} movie={movie} />;
			})}
		</div>
	);
};
