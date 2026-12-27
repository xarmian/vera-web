import { encode } from 'uqr';

export function qrCode(uri: string) {
	const { size, data } = encode(uri, { ecc: 'M', border: 4 });
	const path = data
		.map((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : '')).join(''))
		.join('');
	return { size, data, path };
}
