import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import type { Movie } from '@/movies/type/movie.interface';
import { Star } from 'lucide-react';

interface Props {
	similarMovie: Movie;
	onSelectMovie: (id: number) => void;
}
export const MovieSimilarCard = ({ similarMovie, onSelectMovie }: Props) => {
	return (
		<Card
			key={similarMovie.id}
			className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer bg-card border-border p-0"
			onClick={() => onSelectMovie(similarMovie.id)}
		>
			<div className="relative aspect-[3/4] overflow-hidden">
				<img
					src={similarMovie.medium_cover_image}
					alt={`Poster de ${similarMovie.title}`}
					className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
				<div className="absolute top-2 right-2">
					<Badge variant="secondary" className="bg-black/70 text-white border-0 text-xs">
						<Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
						{similarMovie.rating}
					</Badge>
				</div>
			</div>
			<CardContent className="p-3">
				<h3 className="font-semibold text-sm text-card-foreground line-clamp-2 text-balance">
					{similarMovie.title}
				</h3>
				<p className="text-xs text-muted-foreground mt-1">{similarMovie.year}</p>
			</CardContent>
		</Card>
	);
};
