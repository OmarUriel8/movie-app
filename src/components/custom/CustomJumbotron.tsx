interface Props {
	title: string;
	description: string;
}
export const CustomJumbotron = ({ title, description }: Props) => {
	return (
		<div className="text-center mb-8">
			<h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-950 bg-clip-text text-transparent mb-2 pb-2">
				{title}
			</h1>
			<p className="text-gray-600 text.lg">{description}</p>
		</div>
	);
};
