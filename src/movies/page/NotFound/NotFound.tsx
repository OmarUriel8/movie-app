import { Button } from '@/components/ui/button';
import { Link } from 'react-router';

export const NotFound = () => {
	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
			<div className="text-center space-y-8 max-w-md">
				{/* Error Code */}
				<div className="space-y-4">
					<h1 className="text-8xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">
						404
					</h1>
					<div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
				</div>

				{/* Error Message */}
				<div className="space-y-4">
					<h2 className="text-2xl font-bold text-white">Película no encontrada</h2>
					<p className="text-slate-400 leading-relaxed">
						Parece que esta página se perdió en el multiverso. La película que buscas no
						existe en nuestra base de datos.
					</p>
				</div>

				{/* Movie Reel Icon */}
				<div className="flex justify-center">
					<div className="w-16 h-16 border-4 border-purple-500/30 rounded-full flex items-center justify-center">
						<svg
							className="w-8 h-8 text-purple-400"
							fill="currentColor"
							viewBox="0 0 24 24"
						>
							<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
						</svg>
					</div>
				</div>

				{/* Action Button */}
				<div className="pt-4">
					<Link to="/">
						<Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105">
							Volver al inicio
						</Button>
					</Link>
				</div>

				{/* Additional Info */}
				<p className="text-sm text-slate-500">Error 404 - Página no encontrada</p>
			</div>
		</div>
	);
};
