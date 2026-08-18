import { env } from '$env/dynamic/public';

export const APP_STORE_URL =
	env.PUBLIC_APP_STORE_URL ||
	'https://apps.apple.com/us/app/cambium-plant-care-health/id6790491406';
