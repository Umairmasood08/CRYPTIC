import heroImg from '../assets/campaigns/hero.jpg';
import mood1 from '../assets/campaigns/mood-1.jpg';
import mood2 from '../assets/campaigns/mood-2.jpg';
import mood3 from '../assets/campaigns/mood-3.jpg';
import mood4 from '../assets/campaigns/mood-4.jpg';

import ringsImg from '../assets/collections/rings.jpg';
import necklacesImg from '../assets/collections/necklaces.jpg';
import earringsImg from '../assets/collections/earrings.jpg';
import braceletsImg from '../assets/collections/bracelets.jpg';

import prod1 from '../assets/products/prod-1.jpg';
import prod1Alt from '../assets/products/prod-1-alt.jpg';
import prod2 from '../assets/products/prod-2.jpg';
import prod2Alt from '../assets/products/prod-2-alt.jpg';
import prod3 from '../assets/products/prod-3.jpg';
import prod3Alt from '../assets/products/prod-3-alt.jpg';
import prod4 from '../assets/products/prod-4.jpg';
import prod4Alt from '../assets/products/prod-4-alt.jpg';

export const HERO_MEDIA = {
  image: heroImg,
  alt: 'CRYPTIC Fine Jewellery — Editorial Campaign',
};

export const COLLECTIONS = [
  {
    id: 'rings',
    title: 'Rings',
    subtitle: 'Sculpted 18k Gold & Diamonds',
    image: ringsImg,
    href: '#collections',
  },
  {
    id: 'necklaces',
    title: 'Necklaces',
    subtitle: 'Architectural Chains & Pendants',
    image: necklacesImg,
    href: '#collections',
  },
  {
    id: 'earrings',
    title: 'Earrings',
    subtitle: 'Fluid Silhouettes in Motion',
    image: earringsImg,
    href: '#collections',
  },
  {
    id: 'bracelets',
    title: 'Bracelets',
    subtitle: 'Tactile Cuffs & Links',
    image: braceletsImg,
    href: '#collections',
  },
];

export const MOODBOARD_IMAGES = [
  {
    id: 'm1',
    image: mood1,
    caption: '01 — Study in Warm Gold',
    size: 'tall',
  },
  {
    id: 'm2',
    image: mood2,
    caption: '02 — Solitaire Proportion',
    size: 'wide',
  },
  {
    id: 'm3',
    image: mood3,
    caption: '03 — Chiaroscuro Detail',
    size: 'square',
  },
  {
    id: 'm4',
    image: mood4,
    caption: '04 — Heirloom Form',
    size: 'tall',
  },
];

export const SIGNATURE_PRODUCTS = [
  {
    id: 'sig-1',
    name: 'Aurelia Signet Ring',
    category: '18k Yellow Gold',
    price: '$2,450',
    image: prod1,
  },
  {
    id: 'sig-2',
    name: 'Vespera Drop Pendant',
    category: '18k Gold & Pavé Diamond',
    price: '$3,800',
    image: prod2,
  },
  {
    id: 'sig-3',
    name: 'Soren Sculpted Hoops',
    category: '18k Brushed Gold',
    price: '$1,920',
    image: prod3,
  },
  {
    id: 'sig-4',
    name: 'Kaelen Link Cuff',
    category: '18k Solid Gold',
    price: '$4,200',
    image: prod4,
  },
  {
    id: 'sig-5',
    name: 'Nocturne Band',
    category: '18k Gold & Onyx',
    price: '$2,150',
    image: prod1Alt,
  },
];

export const NEW_ARRIVALS = [
  {
    id: 'arr-1',
    name: 'Solstice Solitaire Ring',
    material: '18k Gold · 0.8ct Diamond',
    price: '$3,400',
    image: prod1,
    hoverImage: prod1Alt,
  },
  {
    id: 'arr-2',
    name: 'Lumina Collar Necklace',
    material: '18k Recycled Gold',
    price: '$4,650',
    image: prod2,
    hoverImage: prod2Alt,
  },
  {
    id: 'arr-3',
    name: 'Vela Ear Cuffs',
    material: '18k Gold · Pearl',
    price: '$1,480',
    image: prod3,
    hoverImage: prod3Alt,
  },
  {
    id: 'arr-4',
    name: 'Caelum Chain Bracelet',
    material: '18k Solid Gold',
    price: '$2,290',
    image: prod4,
    hoverImage: prod4Alt,
  },
];

export const CAMPAIGN_FILM_MEDIA = {
  poster: mood3,
  title: 'NOCTURNE IV',
  subtitle: 'Autumn / Winter Fine Jewellery Campaign',
};
