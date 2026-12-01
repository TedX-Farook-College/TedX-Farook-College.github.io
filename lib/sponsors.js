const sponsorList = [
	{
		logo: '/images/s4/sponsors/nishka.webp',
		name: 'Nishka Jewellery',
	},
	{
		logo: '/images/s4/sponsors/new-palace.webp',
		name: 'New Palace Catering',
	},
	{
		logo: '/images/s4/sponsors/amana.webp',
		name: 'Amana Toyota',
	},
	{
		logo: '/images/s4/sponsors/foo-foods.webp',
		name: 'Foo Foods',
	},
	{
		logo: '/images/s4/sponsors/adam.webp',
		name: 'Adam Group of Events',
	},
	{
		logo: '/images/s4/sponsors/em-pure.webp',
		name: 'Em.pure',
	},
	{
		logo: '/images/s4/sponsors/fulva.webp',
		name: 'Fulva',
	},
	{
		logo: '/images/s4/sponsors/high-eight.webp',
		name: 'High Eight Billiards Club',
	},
	{
		logo: '/images/s4/sponsors/aurara.webp',
		name: 'Aurara Holidays',
	},
	{
		logo: '/images/s4/sponsors/corekraft.webp',
		name: 'Corekraft',
	},
];

export const marqueeSponsors = sponsorList.map((sponsor) => ({
	logo: sponsor.logo,
	name: sponsor.name,
}));

export const hoverEffectSponsors = sponsorList.map((sponsor) => ({
	title: sponsor.name,
	logo: sponsor.logo,
}));
