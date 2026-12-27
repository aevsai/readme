// Spread photos evenly, putting the extra photos in the first rows.
export function photoRows(count: number, maxColumns: number) {
	const rows = Math.ceil(count / maxColumns);
	return Array.from({ length: rows }, (_, i) =>
		Math.floor(count / rows) + (i < count % rows ? 1 : 0),
	);
}
