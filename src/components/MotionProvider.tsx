'use client';
import { MotionConfig } from 'framer-motion';

/** Szanuje systemowe ustawienie „ogranicz ruch”. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
	return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
