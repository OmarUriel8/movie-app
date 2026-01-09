import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useRef } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';

export const MovieSearch = () => {
	const inputRef = useRef<HTMLInputElement>(null);
	const [searchParams, setSearchParams] = useSearchParams();
	const location = useLocation();
	const navigate = useNavigate();

	const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
		if (event.key !== 'Enter') return;

		const value = inputRef.current?.value ?? '';
		//searchParams.set('query', value);
		if (location.pathname.includes('/movie/')) {
			navigate('/');
		}
		setSearchParams({ query: value });
	};

	// const setQueryParams = (name: string, value: string) => {
	// 	searchParams.set(name, value);
	// 	setSearchParams([...searchParams]);
	// };

	return (
		<div className="flex justify-center mb-4">
			<div className="relative w-full max-w-md">
				<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 h-5 w-5" />
				<Input
					ref={inputRef}
					placeholder="Busca peliculas, años, categorias..."
					className="pl-12 h-12 text-lg bg-white border-2 border-gray-300"
					onKeyDown={handleKeyDown}
					defaultValue={searchParams.get('query') ?? ''}
				/>
			</div>
		</div>
	);
};
