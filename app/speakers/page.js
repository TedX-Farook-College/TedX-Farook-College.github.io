'use client'
import React, { useState } from 'react';
import { motion } from 'motion/react';
import Footer from '@/components/main/Footer';
import Navbar from '@/components/main/Navbar';
import Image from 'next/image';

const Speakers = () => {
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
            transition: { duration: 0.6, ease: 'easeOut' },
        },
    };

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

    const [flippedIndex, setFlippedIndex] = useState(null);

    const handleCardClick = (index) => {
        setFlippedIndex(prev => (prev === index ? null : index));
    };

    return (
        <div
            className="min-h-screen pt-20 md:pt-28 text-white font-sans relative overflow-hidden"
            style={{
                backgroundImage:
                    'linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.9)), url("/images/bg.svg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
            }}
        >
            <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-[250px] sm:w-[350px] md:w-[500px] h-[250px] sm:h-[350px] md:h-[500px] bg-red-600/60 rounded-full blur-[150px] sm:blur-[200px] md:blur-[250px] opacity-30" />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[350px] sm:w-[500px] md:w-[600px] h-[350px] sm:h-[500px] md:h-[600px] bg-red-800/50 rounded-full blur-[200px] sm:blur-[250px] md:blur-[300px] opacity-20" />

            <Navbar activePage="Speakers" />

            <motion.section
                className="py-10 px-4 sm:px-8 md:px-12 lg:px-20 relative z-10"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={containerVariants}
            >
                <motion.div variants={itemVariants}>
                    <h1 className="text-white text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-12 text-center tracking-tight">
                        Speakers
                    </h1>

                    <div className="grid gap-6 justify-center px-4 sm:px-6 md:px-8 lg:px-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                        {speakers.map((speaker, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.08 }}
                                className="group perspective w-full"
                                onClick={() => handleCardClick(index)}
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
                                            width={1080}
                                            height={1350}
                                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                            src={speaker.image}
                                            alt={speaker.name}
                                            // sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

            <Footer />
        </div>
    );
};

export default Speakers;
