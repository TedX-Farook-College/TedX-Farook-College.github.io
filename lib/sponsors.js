const sponsorList = [
	{
		logo: '/images/s4/sponsors/adam.webp',
		name: 'Adam',
		link: 'https://adamgroupofevents.com/',
	},
	{
		logo: '/images/s4/sponsors/amana.webp',
		name: 'Amana Toyota',
	},
	{
		logo: '/images/s4/sponsors/aurara.webp',
		name: 'Aurara Holidays',
		link: 'https://auroraholidays.in/',
	},
	{
		logo: '/images/s4/sponsors/corekraft.webp',
		name: 'Corekraft',
		link: 'https://mycorekraft.com/',
	},
	{
		logo: '/images/s4/sponsors/em-pure.webp',
		name: 'em.pure',
		link: 'https://www.instagram.com/empure.in/',
	},
	{
		logo: '/images/s4/sponsors/foo-foods.webp',
		name: 'Foo Foods',
		link: 'https://foofoods.in/',
	},
	{
		logo: '/images/s4/sponsors/fulva.webp',
		name: 'Fulva',
		link: 'https://www.fulva.in/',
	},
	{
		logo: '/images/s4/sponsors/high-8.webp',
		name: 'High Eight Billiards Club',
	},
	{
		logo: '/images/s4/sponsors/new-palace.webp',
		name: 'New Palace',
		link: 'https://www.instagram.com/newpalacecatering/',
	},
	{
		logo: '/images/s4/sponsors/nishka.webp',
		name: 'Nishka',
		link: 'https://nishkajewellery.in/',
	},
];

export const marqueeSponsors = sponsorList.map((sponsor) => ({
	logo: sponsor.logo,
	name: sponsor.name,
	link: sponsor.link,
}));

export const hoverEffectSponsors = sponsorList.map((sponsor) => ({
	title: sponsor.name,
	link: sponsor.link,
	logo: sponsor.logo,
}));
