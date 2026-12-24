import type { CollectionInfo } from '../types';

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: 'tableware-ceramics',
    name: 'Tableware & Ceramics',
    shortName: 'Ceramics',
    eyebrow: 'Collection I',
    description:
      'Wheel-thrown stoneware, fluted vessels, and bone-glazed porcelain shaped in small batches for the unhurried table.',
    curatorialNote:
      'Each vessel carries the quiet signature of its maker—subtle ash speckling, raw foot rings, and matte glazes tuned to catch morning light.',
    image: '/images/prod-vase.jpg',
    itemCountLabel: '14 Objects',
    layoutHint: 'tall',
  },
  {
    slug: 'lighting-brass',
    name: 'Lighting & Brass',
    shortName: 'Lighting',
    eyebrow: 'Collection II',
    description:
      'Architectural luminaires in unlacquered burnished brass paired with hand-pleated Belgian linen and warm silk shades.',
    curatorialNote:
      'Left deliberately unsealed, our solid brass develops a rich, honeyed patina over decades of quiet domestic use.',
    image: '/images/prod-lamp.jpg',
    itemCountLabel: '11 Objects',
    layoutHint: 'standard',
  },
  {
    slug: 'textiles-linen',
    name: 'Textiles & Linen',
    shortName: 'Textiles',
    eyebrow: 'Collection III',
    description:
      'Stone-washed Belgian flax throws and Scottish merino herringbone weaves dyed exclusively in botanical earth tones.',
    curatorialNote:
      'Woven slowly on shuttle looms to preserve selvedge integrity, softness, and generational durability.',
    image: '/images/prod-linen.jpg',
    itemCountLabel: '18 Objects',
    layoutHint: 'standard',
  },
  {
    slug: 'leather-travel',
    name: 'Fine Leather & Travel',
    shortName: 'Leather',
    eyebrow: 'Collection IV',
    description:
      'Vegetable-tanned Tuscan saddle leather goods constructed with waxed linen thread and solid brushed-brass hardware.',
    curatorialNote:
      'Designed as lifelong companions for rail journeys and quiet weekends, burnished by hand along every exposed edge.',
    image: '/images/prod-weekender.jpg',
    itemCountLabel: '9 Objects',
    layoutHint: 'wide',
  },
  {
    slug: 'apothecary-objects',
    name: 'Apothecary & Objects',
    shortName: 'Objects',
    eyebrow: 'Collection V',
    description:
      'Botanical home fragrances in glazed ceramic and fluted glass alongside carved Roman travertine desk companions.',
    curatorialNote:
      'Composed with cedarwood, dry vetiver, crushed cypress, and bitter orange peel to anchor rooms without overwhelming them.',
    image: '/images/prod-candle.jpg',
    itemCountLabel: '16 Objects',
    layoutHint: 'standard',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'The Mercer lamp and Alder vase arrived wrapped in heavy cotton twill like heirloom pieces. They have transformed the stillness of our reading room.',
    author: 'Eleanor Whitfield',
    location: 'London',
    piece: 'Mercer Burnished Brass Lamp',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Rarely does a contemporary house honor proportion and weight so thoughtfully. The saddle leather weekender looks even finer after a dozen flights.',
    author: 'Henrik Lindholm',
    location: 'Copenhagen',
    piece: 'Whitmore Leather Weekender',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'From the Kanso porcelain tea service to the scent of cedar drifting from the study, every Harrow & Vale object belongs in the room effortlessly.',
    author: 'Claire Beaumont',
    location: 'Paris',
    piece: 'Kanso Porcelain Tea Service',
    rating: 5,
  },
];

export const BRAND_MILESTONES = [
  {
    year: '1994',
    title: 'Founded in Bloomsbury',
    description:
      'Arthur Harrow and Evelyn Vale opened a modest showroom curating British stoneware, turned brass lighting, and fine woven linens.',
  },
  {
    year: '2008',
    title: 'Kyoto & Tuscany Partnerships',
    description:
      'Direct studio relationships with fourth-generation ceramicists in Shigaraki and vegetable-tanning workshops outside Florence shaped our permanent edition.',
  },
  {
    year: '2026',
    title: 'Objects for Quiet Living',
    description:
      'Today, every numbered piece is produced in small seasonal batches and shipped globally in plastic-free linen-bound archival packaging.',
  },
];
