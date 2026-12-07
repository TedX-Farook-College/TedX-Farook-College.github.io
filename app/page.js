'use client';

import { useState } from 'react'
import * as motion from 'motion/react-client';
import Footer from '../components/main/Footer';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/main/Navbar';
import { IoTicketOutline } from "react-icons/io5";

export default function Home() {
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: { staggerChildren: 0.1 },
		},
	};

	const itemVariants = {
		hidden: { y: 20, opacity: 0 },
		visible: {
			y: 0,
			opacity: 1,
			transition: { duration: 0.5 },
		},
	};

	const [flippedIndex, setFlippedIndex] = useState(null);


	const speakers = [
		{ image: '/images/s4/speakers/Abdul.webp', name: 'Abdul Kareem', desc: <span>Abdul Kareem, popularly known as Kareemgraphy, is a calligraffiti artist and designer from Malappuram, Kerala. His work fuses Arabic calligraphy with modern graffiti-inspired styles, and includes public art installations and live performances. His fascination with Arabic letters began at the age of six, and he spent years in Madinah studying old inscriptions. He founded Kareemgraphy in Doha, and his works have been featured at events such as the FIFA World Cup Qatar, AFC Asian Cup 2023 and the Dubai World Cup. He uses his style to address social realities and celebrates the human touch in a digital age</span> },
		{ image: '/images/s4/speakers/Doney.webp', name: 'Arjun Doney', desc: <span>Arjun Doney is a Sharjah-based entrepreneur, certified fitness trainer and digital content creator, widely recognised for his relatable family comedy videos on YouTube and Instagram. His ability to transform everyday moments into engaging and humorous content has earned him a loyal audience across multiple platforms. What began as a creative initiative during the 2020 lockdown to stay connected with relatives in Kerala has evolved into a successful digital presence, with his videos frequently reaching nearly a million views.</span> },
		{ image: '/images/s4/speakers/Swapnaa.webp', name: 'Dr. M S Swapna', desc: <span>Dr. M. S. Swapna is a physicist and researcher from Thiruvananthapuram with a strong academic background in photonics and physics. She is a DST Women Scientist (WISE-PDF) at the University of Kerala, where her research focuses on nanobiophotonics, photothermal spectroscopy and time series analysis. She previously worked as a postdoctoral researcher at the University of Nova Gorica, Slovenia, from 2022 to 2024.Her work reflects her continued engagement with scientific research and exploration.</span> },
		{ image: '/images/s4/speakers/Mueen.webp', name: 'Dr. Ajmal Mueen M A', desc: <span>Dr Ajmal Mueen M A is a renowned historian and academic from Kozhikode, Kerala, who heads the Department of History at MAMO College. He is known for his work on the city's multicultural heritage and for moving history beyond the classroom, taking it out of textbooks so people can experience it for real. He is the founder of City Chronicles and directs the Calicut Heritage Walk, and his commentary has been cited in publications such as The Hindu. He also collaborates with groups like ARPO as a heritage consultant.</span> },
		{ image: '/images/s4/speakers/Krishna.webp', name: 'Arundhathi Krishna', desc: <span>Arundhathi Krishna is the Community and Partnerships Head at TinkerHub Foundation and Curator of Global Shapers Kochi Hub. She builds programs that bridge formal education and employable tech across Kerala campuses. She is a two-time speaker at the Global Shapers Annual Summit, she has also represented her hub at the United Nations in Geneva, and continues to tackle education and workforce challenges through partnerships and open learning spaces.</span> },
		{ image: '/images/s4/speakers/Cholin.webp', name: 'Cholin Joy', desc: <span>Cholin Joy is a wildlife enthusiast, photographer, videographer and nature storyteller, known online through pikolins.vibe and pikwoods. He creates documentary-style videos that capture his travels and encounters with wildlife, offering viewers a glimpse into the natural world. His exploration takes him all over India and features forest safaris and stays, trekking, and journeys through national parks. Joy also conducts wildlife workshops, sharing his love for nature and encouraging others to explore the wilderness.</span> },
		{ image: '/images/s4/speakers/Nadeem.webp', name: 'Nadeem Safran Kongath', desc: <span>Nadeem Safran Kongath is an entrepreneur and the Managing Director of Thara Global Holdings. Based in Perinthalmanna, he has been involved in building and growing businesses in areas such as retail, consumer products and distribution. He is also the founder of Karikku, a premium tender coconut water brand that has expanded across India and international markets. His work reflects the importance of taking initiative and having the courage to build something from the ground up.</span> },
		{ image: '/images/s4/speakers/Nadirr.webp', name: 'Nadir T K', desc: <span>Nadir TK is a third-year BSc Statistics student at Farook College and a content creator who uses digital platforms to share his experiences, reflections, and perspectives on life and personal growth. Through his content, he engages with audiences and peers, encouraging conversations and offering new ways of looking at everyday experiences. He was also a panelist at Sparsham 2026, the inter-college palliative care fest organised by Oasis GECT. Representing Farook College, he brings his experiences and perspectives to the TEDx stage.</span> },
	];

	return (
		<div className="bg-black min-h-screen text-white font-sans relative overflow-hidden">
			{/* Background Glow */}
			<div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-[300px] sm:w-[450px] md:w-[550px] h-[300px] sm:h-[450px] md:h-[550px] bg-red-600/50 rounded-full blur-[180px] opacity-30 pointer-events-none" />

			<div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[550px] md:w-[650px] h-[400px] sm:h-[550px] md:h-[650px] bg-red-900/40 rounded-full blur-[220px] opacity-20 pointer-events-none" />

			<Navbar activePage="Home" />

			{/* Hero Section */}
			<section className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ff000010,transparent_70%)]"></div>

				{/* Huge Background Text */}
				<Image
					src="/images/s4/xx.webp"
					alt="TEDx Logo"
					width={3240}
					height={4050}
					aria-hidden="true"
					className="hero-season-number absolute left-1/2 top-1/2 h-auto w-full -translate-x-1/2 -translate-y-1/2 opacity-30 text-red-800/20 drop-shadow-[0_0_60px_rgba(255,0,0,0.4)] md:h-full md:w-auto"
					style={{
						WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
						WebkitMaskComposite: 'source-in',
						maskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
						maskComposite: 'intersect',
					}}
				/>

				{/* Tag */}
				<div className="hero-intro relative z-10 mb-5">
					<span className="border border-red-500/40 bg-red-500/10 text-red-400 px-5 py-2 rounded-full text-sm tracking-[0.2em]">
						TEDxFAROOK COLLEGE
					</span>
				</div>

				{/* Main Title */}
				<h1 className="hero-intro text-5xl sm:text-6xl md:text-8xl font-extrabold relative z-10 leading-none">
					<span className="text-white">Season</span>{' '}
					<span className="text-red-500">4</span>
				</h1>

				{/* Description */}
				<p className="hero-intro text-white/60 mt-6 max-w-2xl relative z-10 text-sm sm:text-base leading-relaxed">
					A new stage. New stories. New perspectives. TEDxFarookCollege
					returns with Season 4 — an experience designed to inspire,
					challenge, and ignite ideas worth spreading.
				</p>

				{/* Buttons */}

				<div className="flex justify-center items-center mt-10 relative z-10">
					<motion.div
						className="flex flex-col sm:flex-row gap-4 justify-center items-center"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.6 }}
					>
						<a
							href="#speakers"
							className="border border-red-500 text-red-400 hover:bg-red-500 hover:text-white px-8 py-3 rounded-full font-semibold transition duration-300 hover:scale-105 min-w-[240px]"
						>
							Meet Our Speakers
						</a>
						<a href="https://makemypass.com/event/tedxfarook-college-season-4" target="_blank" rel="noopener noreferrer">
							<button className="border flex items-center justify-center border-red-500 bg-red-500 text-white hover:bg-transparent hover:text-red-500 px-8 py-3 rounded-full font-semibold transition duration-300 hover:scale-105 min-w-[240px]">
								Get Tickets <IoTicketOutline className="ml-2" />
							</button>
						</a>
					</motion.div>
				</div>

				{/* Bottom Scroll Text */}
				{/* <motion.div
					className="absolute bottom-10 text-white/30 text-xs tracking-[0.3em] uppercase"
					animate={{ opacity: [0.3, 1, 0.3] }}
					transition={{
						duration: 2,
						repeat: Infinity,
					}}
				>
					Stay Tuned
				</motion.div> */}
			</section>

			{/*Speaker Section*/}
			<motion.section
				className="scroll-mt-30 py-auto px-4 sm:px-8 md:px-12 lg:px-16 relative z-10"
				initial="hidden"
				id="speakers"
				whileInView="visible"
				viewport={{ once: true }}
				variants={containerVariants}
			>

				<div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-[300px] sm:w-[450px] md:w-[550px] h-[300px] sm:h-[450px] md:h-[550px] bg-red-600/50 rounded-full blur-[180px] opacity-30 pointer-events-none" />

				<div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[550px] md:w-[650px] h-[400px] sm:h-[550px] md:h-[650px] bg-red-900/40 rounded-full blur-[220px] opacity-20 pointer-events-none" />


				<motion.div variants={itemVariants}>
					<motion.h2
						className="text-white text-3xl sm:text-2xl lg:text-6xl  font-bold mb-12 text-center"
						variants={itemVariants}
					>
						Speakers
					</motion.h2>

					<div className="grid gap-6 justify-center px-4 sm:px-6 md:px-8 lg:px-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
						{speakers.map((speaker, index) => (
							<motion.div
								key={index}
								variants={itemVariants}
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ delay: index * 0.08 }}
								className="group perspective w-full"
								onClick={() => setFlippedIndex(current => current === index ? null : index)}
							>
								<div
									className={`relative w-full inline-block transition-transform duration-700 transform-style-preserve-3d
								 ${flippedIndex === index ? 'rotate-y-180' : ''}
								 group-hover:rotate-y-180 md:group-hover:rotate-y-180
								 lg:scale-90`}
								>
									{/* FRONT SIDE */}
									<div className="relative rounded-xl overflow-hidden backface-hidden border border-red-700">
										<Image
											width={500}
											height={500}
											src={speaker.image}
											alt={speaker.name}
											className="w-full h-auto object-cover block"
										/>
									</div>

									{/* BACK SIDE */}
									<div
										className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-red-900/95 to-black/95
								 rounded-xl border border-red-700 px-4 py-4 flex flex-col justify-center items-center
								 text-center text-sm sm:text-base text-red-100 leading-snug rotate-y-180 backface-hidden overflow-y-auto scrollbar-none"
									>
										<p className="text-lg font-semibold text-red-400 mb-2"><i>{speaker.name}</i></p>
										<div>{speaker.desc}</div>
									</div>
								</div>
							</motion.div>
						))}
					</div>

				</motion.div>
			</motion.section>
			{/* Divider */}
			<hr className="border-t border-red-500/30 mx-4 sm:mx-8 md:mx-16" />

			{/* Info Section */}
			<motion.section
				className="flex flex-col items-center justify-center py-20 relative z-10"
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, amount: 0.4 }}
				variants={containerVariants}
			>
				<div className="w-full overflow-hidden sm:hidden" aria-label="Ideas worth spreading">
					<div className="flex w-max animate-[info-marquee_14s_linear_infinite] gap-3 text-3xl font-bold">
						{[0, 1].map((copy) => (
							<div key={copy} className="flex shrink-0 gap-3 pr-3" aria-hidden={copy === 1}>
								{['IDEAS', 'WORTH', 'SPREADING'].map((word) => (
									<div key={word} className="bg-[#140000] border border-white/10 px-4 py-3 rounded-md shadow-lg">
										{word}
									</div>
								))}
							</div>
						))}
					</div>
				</div>
				<motion.div
					className="hidden sm:flex gap-3 sm:gap-5 text-3xl sm:text-5xl font-bold"
					variants={containerVariants}
				>
					{['IDEAS', 'WORTH', 'SPREADING'].map((word) => (
						<motion.div
							key={word}
							className="bg-[#140000] border border-white/10 px-4 sm:px-6 py-3 rounded-md shadow-lg"
							variants={itemVariants}
						>
							{word}
						</motion.div>
					))}
				</motion.div>

				<motion.p
					className="mt-8 text-white/70 text-center max-w-2xl text-sm sm:text-base px-4 leading-relaxed"
					variants={itemVariants}
				>
					Season 4 is currently in the making. From visionary speakers to
					immersive experiences, we are crafting something unforgettable for
					the TEDxFarookCollege community.
				</motion.p>
			</motion.section>

			<Footer />
		</div>
	);
}
