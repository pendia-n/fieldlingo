export const valid = (name) => /^[a-z0-9_]{3,24}$/.test(name);
export function strength(password, name) {
	if (
		!password ||
		password.length < 12 ||
		password.length > 128 ||
		new Set(password).size < 6 ||
		(name.length >= 3 && password.toLowerCase().includes(name)) ||
		/password|123456|qwerty/i.test(password)
	)
		return 0;
	return password.length >= 16 ? 2 : 1;
}
