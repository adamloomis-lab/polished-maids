// The part of the house window the dog sits in: left, top, width, height.
export const GONE = [0.2, 0.67, 0.55, 0.32];
export const cut = (W, H) => ({ left: Math.round(W * GONE[0]), top: Math.round(H * GONE[1]), width: Math.round(W * GONE[2]), height: Math.round(H * GONE[3]) });
