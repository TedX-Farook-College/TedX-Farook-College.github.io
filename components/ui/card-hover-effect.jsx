import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export const HoverEffect = ({ items, className }) => {
	let [hoveredIndex, setHoveredIndex] = useState(null);

	return (
		<div
			className={cn(
				'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 py-10',
				className
			)}
		>
			{items.map((item, idx) => {
				const key = item.title ?? item.name ?? idx;
				const cardContent = (
					<>
						<AnimatePresence>
							{hoveredIndex === idx && (
								<motion.span
									className="absolute inset-0 h-full w-full bg-zinc-800/[0.8] block rounded-3xl"
									layoutId="hoverBackground"
									initial={{ opacity: 0 }}
									animate={{
										opacity: 1,
										transition: { duration: 0.15 },
									}}
									exit={{
										opacity: 0,
										transition: { duration: 0.15 },
									}}
								/>
							)}
						</AnimatePresence>
						<Card>
							{item.logo && (
								<Image
									width={300}
									height={300}
									// sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
									src={item.logo}
								alt={`${item.name ?? item.title ?? 'Sponsor'} logo`}
									sizes="(max-width: 640px) 100vw, 300px"
									className="w-full h-48 object-contain rounded-t-2xl"
								/>
							)}

							{/* Apply responsive classes directly here */}
							<CardTitle className="hidden sm:block">{item.title}</CardTitle>
							{/* <CardDescription className="hidden sm:block">{item.description}</CardDescription> */}
						</Card>
					</>
				);
				const wrapperProps = {
					className: 'relative group block p-2 h-full w-full',
					onMouseEnter: () => setHoveredIndex(idx),
					onMouseLeave: () => setHoveredIndex(null),
				};

				return item?.link ? (
					<a href={item.link} target="_blank" rel="noopener noreferrer" key={key} {...wrapperProps}>
						{cardContent}
					</a>
				) : (
					<div key={key} {...wrapperProps}>
						{cardContent}
					</div>
				);
			})}
		</div>


	);
};

export const Card = ({ className, children }) => {
	return (
		<div
			className={cn(
				'rounded-2xl h-full w-full p-4 overflow-hidden bg-white/5 border border-transparent dark:border-zinc-800/[0.2] group-hover:border-zinc-700 relative z-20',
				className
			)}
		>
			<div className="relative z-50">{children}</div>
		</div>
	);
};

export const CardTitle = ({ children }) => {
	return (
		<h4 className="text-zinc-100 font-bold tracking-wide mt-4 hidden sm:block">
			{children}
		</h4>
	);
};

export const CardDescription = ({ children }) => {
	return (
		<p className="mt-8 text-zinc-400 tracking-wide leading-relaxed text-sm hidden sm:block">
			{children}
		</p>
	);
};

