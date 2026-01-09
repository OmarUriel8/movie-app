import { Outlet } from 'react-router';

export const MovieLayout = () => {
	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
			<div className="max-w-7xl mx-auto p-6">
				{/* <CustomMenu /> */}
				<Outlet />
			</div>
		</div>
	);
};
