import ai from '../assets/img/ai.jpg';
import deploy from '../assets/img/deploy.jpg';
import grow from '../assets/img/grow.jpg';
import hero from '../assets/img/hero.jpg';
import product from '../assets/img/product.jpg';
import ivote from '../assets/img/ivote-login.png';
import type { ImageKey } from '../data/services';

export const IMAGES: Record<ImageKey, ImageMetadata> = { ai, deploy, grow, hero, product };
export const IVOTE = ivote;

/** Alt text for the stand-in photography. */
export const ALTS: Record<ImageKey, string> = {
  hero: 'An engineer typing at a desk at night, code on a monitor and a desk lamp glowing (stand-in photo)',
  ai: 'A circuit board with green status LEDs in low light (stand-in photo)',
  deploy: 'A dark data-centre aisle lined with server racks and green status lights (stand-in photo)',
  grow: 'A phone on a tripod beside a laptop showing a rising chart, under a desk lamp (stand-in photo)',
  product: 'A hand sketching a product wireframe on dark paper beside a coffee cup (stand-in photo)',
};
