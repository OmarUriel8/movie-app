import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { useSearchParams } from 'react-router';
interface Props {
	totalPages: number;
	limit?: number;
}

export const CustomPagination = ({ totalPages }: Props) => {
	const [searchParams, setSearchParams] = useSearchParams();

	const queryPage = searchParams.get('page') ?? '1';
	const page = isNaN(Number(queryPage)) ? 1 : Number(queryPage);

	const handlePageChange = (page: number) => {
		if (page < 1 || page > totalPages) return;

		searchParams.set('page', page.toString());
		setSearchParams(searchParams);
	};

	const createPagination = () => {
		const pages: (number | string)[] = [];

		// Siempre mostrar las primeras 3 páginas
		for (let i = 1; i <= Math.min(3, totalPages); i++) {
			pages.push(i);
		}

		// Insertar "..." si hay salto antes de la página actual
		if (page > 5) {
			pages.push('left-ellipsis');
		}

		// Mostrar páginas alrededor de la actual
		for (let i = Math.max(4, page - 1); i <= Math.min(totalPages - 3, page + 1); i++) {
			pages.push(i);
		}

		// Insertar "..." si hay salto después de la página actual
		if (page < totalPages - 4) {
			pages.push('right-ellipsis');
		}

		// Siempre mostrar las últimas 3 páginas
		for (let i = Math.max(totalPages - 2, 4); i <= totalPages; i++) {
			if (i > 3) pages.push(i);
		}

		return pages;
	};

	const pagination = createPagination();

	return (
		<div className="flex items-center justify-center space-x-2 mt-3">
			<Button
				variant="outline"
				size="sm"
				disabled={page === 1}
				onClick={() => handlePageChange(page - 1)}
			>
				<ChevronLeft className="h-4 w-4" />
				Anteriores
			</Button>

			{/* Botones dinámicos */}
			{pagination.map((p, index) =>
				typeof p === 'number' ? (
					<Button
						key={index}
						variant={page === p ? 'default' : 'outline'}
						size="sm"
						onClick={() => handlePageChange(p)}
					>
						{p}
					</Button>
				) : (
					<Button key={index} variant="ghost" size="sm" disabled>
						<MoreHorizontal className="h-4 w-4" />
					</Button>
				)
			)}

			<Button
				variant="outline"
				size="sm"
				disabled={page === totalPages}
				onClick={() => handlePageChange(page + 1)}
			>
				Siguientes
				<ChevronRight className="h-4 w-4" />
			</Button>
		</div>
	);
};
