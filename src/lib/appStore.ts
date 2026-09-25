import { env } from '$env/dynamic/public';

export const APP_STORE_URL =
	env.PUBLIC_APP_STORE_URL ||
	'https://apps.apple.com/us/app/cambium-ai-plant-identifier/id6790491406';

export const PLAY_STORE_URL =
	env.PUBLIC_PLAY_STORE_URL ||
	'https://play.google.com/store/apps/details?id=com.maskedsyntax.cambium';
