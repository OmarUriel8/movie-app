import type { Movie } from '@/movies/type/movie.interface';
import { MovieSimilarCard } from './MovieSimilarCard';
import { useNavigate } from 'react-router';

interface Props {
	movies: Movie[];
}
export const MovieSimilarGrid = ({ movies }: Props) => {
	const navigate = useNavigate();

	const handleSimilarMovie = (id: number) => {
		navigate(`/movie/${id}`);
	};

	return (
		<div className="mt-12">
			<h2 className="text-2xl font-bold text-foreground mb-6">Películas Similares</h2>
			<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
				{movies.map((similarMovie) => (
					<MovieSimilarCard
						similarMovie={similarMovie}
						key={similarMovie.id}
						onSelectMovie={handleSimilarMovie}
					/>
				))}
			</div>
		</div>
	);
};
