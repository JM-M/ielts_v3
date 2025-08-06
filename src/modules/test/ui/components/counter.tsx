"use client";

import { useState, useEffect, useCallback } from "react";

interface CountdownTimerProps {
	initialMinutes?: number;
	onComplete?: () => void;
}

export function CountdownTimer({
	initialMinutes = 60,
	onComplete,
}: CountdownTimerProps) {
	const [timeLeft, setTimeLeft] = useState(initialMinutes * 60); // Convert to seconds

	// Format time as HH:MM
	const formatTime = useCallback((seconds: number): string => {
		const hours = Math.floor(seconds / 3600);
		const minutes = Math.floor((seconds % 3600) / 60);

		return `${hours.toString().padStart(2, "0")}:${minutes
			.toString()
			.padStart(2, "0")}`;
	}, []);

	// Countdown effect
	useEffect(() => {
		let interval: NodeJS.Timeout | null = null;

		if (timeLeft > 0) {
			interval = setInterval(() => {
				setTimeLeft((prevTime) => {
					if (prevTime <= 1) {
						onComplete?.();
						return 0;
					}
					return prevTime - 1;
				});
			}, 1000);
		}

		return () => {
			if (interval) {
				clearInterval(interval);
			}
		};
	}, [timeLeft, onComplete]);

	return <span>{formatTime(timeLeft)}</span>;
}
