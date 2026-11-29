// Safe area for 1080x1920 reels (Instagram UI). Text blocks must stay inside; Motion scale up to ~1.16 about the centre
// pushes edge content outward by up to (distance from centre * 0.16), so text near the edges also uses low motion amt.
export const SAFE = {top: 120, bottom: 120, side: 60};
export const TEXT_PAD = '0.2em 0.12em'; // vertical padding so Arabic ascenders/descenders and stroke never clip
export const TEXT_LH = 1.75;
