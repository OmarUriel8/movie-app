import { Star, Calendar, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Movie } from '@/movies/type/movie.interface';
import { useNavigate } from 'react-router';

interface Props {
	movie: Movie;
}

export const MovieGridCard = ({ movie }: Props) => {
	const navigate = useNavigate();

	const handleClick = () => {
		navigate(`/movie/${movie.id}`);
	};

	return (
		<Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-card border-border py-0">
			<div className="relative aspect-[3/4] overflow-hidden">
				<img
					src={movie.medium_cover_image}
					alt={`Poster de ${movie.title}`}
					className="w-full h-full transition-transform duration-300 group-hover:scale-105"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
				<div className="absolute top-3 right-3">
					<Badge variant="secondary" className="bg-black/70 text-white border-0">
						<Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
						{movie.rating}
					</Badge>
				</div>
			</div>

			<CardContent className="p-4">
				<h3 className="font-bold text-lg text-card-foreground mb-2 line-clamp-1 text-balance">
					{movie.title}
				</h3>

				<div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
					<div className="flex items-center gap-1">
						<Calendar className="w-4 h-4" />
						{movie.year}
					</div>
					<div className="flex items-center gap-1">
						<Clock className="w-4 h-4" />
						{movie.runtime} minutes
					</div>
				</div>

				<p className="text-sm text-muted-foreground mb-3 line-clamp-2 leading-relaxed">
					{movie.synopsis}
				</p>

				<div className="mb-4">
					{movie.genres.slice(0, 3).map((genr) => (
						<Badge variant="outline" className="text-xs" key={genr}>
							{genr}
						</Badge>
					))}
					{movie.genres.length > 3 && (
						<Badge variant="outline" className="text-xs bg-gray-100">
							+{movie.genres.length - 3} mas
						</Badge>
					)}
				</div>

				<Button
					onClick={() => handleClick()}
					className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
				>
					Ver Detalles
				</Button>
			</CardContent>
		</Card>
	);
};
