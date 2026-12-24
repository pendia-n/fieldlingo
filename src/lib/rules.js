export const valid = (name) => /^[a-z0-9_]{3,24}$/.test(name);
export function strength(password) {
 if (Array.from(password).length<6 || !/[0-9]/.test(password) || new TextEncoder().encode(password).length>72)return 0;
 return password.length>=12 && new Set(password).size>=6 ? 2 : 1;
}
