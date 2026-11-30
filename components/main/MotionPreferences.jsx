'use client';

import { MotionConfig } from 'motion/react';

export default function MotionPreferences({ children }) {
	return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
