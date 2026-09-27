// Source credits and licenses also ship at /images/plant-health/credits.json.
import photos from '../../static/images/plant-health/credits.json';

export const guidePhotos: Record<string, (typeof photos)[keyof typeof photos]> = photos;
