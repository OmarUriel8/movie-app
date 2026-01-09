import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { RouterProvider } from 'react-router';
import { appRouter } from './router/app.router';

// Create a client
const queryClient = new QueryClient();

export const MovieApp = () => {
	return (
		// Provide the client to your App
		<QueryClientProvider client={queryClient}>
			<RouterProvider router={appRouter} />
			<ReactQueryDevtools />
		</QueryClientProvider>
	);
};
