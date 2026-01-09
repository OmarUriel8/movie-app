import { ArrowLeft, Calendar, Clock, Star, Users } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useParams } from 'react-router';
import { useMovieById } from '@/movies/hooks/useMovieById';
import { useMovieSuggestion } from '@/movies/hooks/useMovieSuggestion';
import { initialName } from '@/lib/initial-name';
import { CustomSpinner } from '@/components/custom/CustomSpinner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MovieSimilarGrid } from '../home/components/MovieSimilarGrid';
import { MovieSearch } from '../home/components/MovieSearch';
import { useEffect } from 'react';

export const MoviePage = () => {
	const { idSlug = '' } = useParams();
	const navigate = useNavigate();

	const { data: movie } = useMovieById(idSlug);
	const { data: suggestions } = useMovieSuggestion(idSlug);

	const handleHomePage = () => {
		navigate('/');
	};

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [movie]);

	if (!movie) {
		return <CustomSpinner />;
	}

	return (
		<div className="h-full bg-background rounded-md">
			<div className="container mx-auto px-4 py-8 ">
				{/**Search */}
				<MovieSearch />

				<Button
					variant="ghost"
					className="mb-6 text-muted-foreground hover:text-foreground"
					onClick={handleHomePage}
				>
					<ArrowLeft className="w-4 h-4 mr-2" />
					Volver al catálogo
				</Button>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Poster */}
					<div className="lg:col-span-1">
						<Card className="overflow-hidden py-0">
							<div className="aspect-[3/4] relative">
								<img
									src={movie.medium_cover_image}
									alt={`Poster de ${movie.title}`}
									className="w-full h-full object-cover"
								/>
							</div>
						</Card>
					</div>
					{/* Información de la película */}
					<div className="lg:col-span-2">
						<div className="space-y-6">
							<div>
								<h1 className="text-4xl font-bold text-foreground mb-4 text-balance">
									{movie.title}
								</h1>

								<div className="flex flex-wrap items-center gap-4 mb-4">
									<div className="flex items-center gap-1 text-muted-foreground">
										<Calendar className="w-4 h-4" />
										<span>{movie.year}</span>
									</div>
									<div className="flex items-center gap-1 text-muted-foreground">
										<Clock className="w-4 h-4" />
										<span>{movie.runtime} minutes</span>
									</div>
									<div className="flex items-center gap-1">
										<Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
										<span className="font-semibold">{movie.rating}/10</span>
									</div>
								</div>

								<div className="flex flex-wrap gap-2 mb-6">
									{movie.genres.map((genre) => (
										<Badge key={genre} variant="secondary">
											{genre}
										</Badge>
									))}
								</div>
							</div>

							<Card>
								<CardContent className="px-6 py-0">
									<h2 className="text-xl font-semibold mb-3 text-card-foreground">
										Sinopsis
									</h2>
									<p className="text-muted-foreground leading-relaxed">
										{movie.description_full}
									</p>
								</CardContent>
							</Card>

							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<Card>
									<CardContent className="px-6 py-0">
										<div className="flex items-center gap-2 mb-3">
											<Users className="w-5 h-5 text-primary" />
											<h3 className="font-semibold text-card-foreground">
												Reparto Principal
											</h3>
										</div>
										<div className="space-y-1">
											{movie?.cast?.map((actor, index) => (
												<div key={index} className="flex items-center">
													<Avatar className="mr-2">
														<AvatarImage src={actor.url_small_image} />
														<AvatarFallback className="bg-gray-300 text-blue-800">
															{initialName(actor.name)}
														</AvatarFallback>
													</Avatar>
													<p className="text-muted-foreground text-sm">{actor.name}</p>
												</div>
											))}
										</div>
									</CardContent>
								</Card>
							</div>
						</div>
					</div>
				</div>

				{(suggestions?.data.movies ?? []).length > 0 ? (
					<MovieSimilarGrid movies={suggestions?.data.movies ?? []} />
				) : (
					<p>Sin sugerencias</p>
				)}
			</div>
		</div>
	);
};

export default MoviePage;
