export const plans = [
	{ id: 'free', name: 'Free', amount: 0, slots: 4, daily: 3 },
	{ id: 'monthly', name: 'Monthly', amount: 5, interval: 'month', slots: 7, daily: 5 },
	{ id: 'annual', name: 'Annual', amount: 57, interval: 'year', slots: 9, daily: 5 },
	...[3, 6, 9].map((slots, i) => ({
		id: 'keep' + slots,
		name: 'Permanent · ' + slots,
		slots,
		amount: [90, 162, 216][i],
		daily: 15
	}))
];
