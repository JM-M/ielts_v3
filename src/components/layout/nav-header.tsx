import { BookOpen } from "lucide-react";

export const NavHeader = () => {
	return (
		<div className="flex items-center gap-2 px-2">
			<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
				<BookOpen className="h-4 w-4" />
			</div>
			<div className="flex flex-col">
				<h2 className="text-sm font-semibold">IELTS Prep</h2>
				<p className="text-xs text-muted-foreground">Test Preparation</p>
			</div>
		</div>
	);
};
