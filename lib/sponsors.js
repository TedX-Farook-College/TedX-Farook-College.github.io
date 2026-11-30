const sponsorList = [
	{
		logo: '/images/s4/sponsors/adam.webp',
		name: 'Adam',
		// description: 'Adam Group of Events is an event management company in Kerala built on more than ten years of hands-on experience planning weddings, corporate events, birthdays, baptisms and family celebrations across the state.',
		link: 'https://adamgroupofevents.com/',
	},
	{
		logo: '/images/s4/sponsors/amana.webp',
		name: 'Amana Toyota',
		// description: 'Amana Toyota is a leading automobile dealership in Kerala, offering a wide range of Toyota vehicles and exceptional customer service.',
	},
	{
		logo: '/images/s4/sponsors/aurara.webp',
		name: 'Aurara Holidays',
		link: 'https://auroraholidays.in/'
	},
	{
		logo: '/images/s4/sponsors/corekraft.webp',
		name: 'Corekraft',
		link: 'https://mycorekraft.com/'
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
		logo: '/images/s4/sponsors/new-palace.webp',
		name: 'New Palace',
		link: 'https://www.instagram.com/newpalacecatering/'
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
	// description: sponsor.description,
	link: sponsor.link,
	logo: sponsor.logo,
}));
