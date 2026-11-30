import { DesignCategory, DesignItem } from '../core/models/models';

/** Tools are stated at section level only, not per item. */
export const DESIGN_TOOLS_NOTE = 'Canva / Photoshop';

/**
 * Filter order. Filters render only for categories that have items, so 'UI/UX' and
 * 'Website Design' stay hidden until you add items with those categories.
 */
export const DESIGN_CATEGORY_ORDER: readonly DesignCategory[] = [
  'Branding',
  'Graphic Design',
  'Social Media',
  'Video',
  'UI/UX',
  'Website Design',
];

const img = 'images/design/';

export const DESIGN_ITEMS: readonly DesignItem[] = [
  { id: 'woody-logo', title: 'Woody Logo', category: 'Branding', kind: 'image', src: `${img}woody_logo.png`, thumb: `${img}woody_logo.png`, width: 500, height: 500, alt: 'Woody logo design', description: 'Logo design.' },
  { id: 'soft-drink-logo', title: 'Soft Drink Logo', category: 'Branding', kind: 'image', src: `${img}soft_drink_logo.png`, thumb: `${img}soft_drink_logo.png`, width: 500, height: 500, alt: 'Soft drink logo design', description: 'Logo design for a soft drink brand.' },
  { id: 'shalom-logo', title: 'Shalom Logo Illustration', category: 'Branding', kind: 'image', src: `${img}shalom_illustration.jpg`, thumb: `${img}shalom_illustration.jpg`, width: 3320, height: 1920, alt: 'Shalom logo illustration', description: 'Logo illustration created for Shalomooty.', relatedExperienceId: 'shalomooty' },
  { id: 'shalom-banner', title: 'Shalom Banner', category: 'Branding', kind: 'image', src: `${img}shalom_banner.png`, thumb: `${img}shalom_banner.png`, width: 596, height: 335, alt: 'Shalom banner design', description: 'Banner design created for Shalomooty.', relatedExperienceId: 'shalomooty' },
  { id: 'home-furnishings-banner', title: 'Home Furnishings Banner', category: 'Graphic Design', kind: 'image', src: `${img}home_furnishings_banner-1600.webp`, thumb: `${img}home_furnishings_banner-1600.webp`, width: 1600, height: 800, alt: 'Home furnishings banner', description: 'Banner design for home furnishings.' },
  { id: 'craft-bazaar-poster', title: 'Craft Bazaar Poster', category: 'Graphic Design', kind: 'image', src: `${img}craft_bazaar_poster.jpg`, thumb: `${img}craft_bazaar_poster.jpg`, width: 1587, height: 2245, alt: 'Craft Bazaar poster', description: 'Poster design for a craft bazaar.' },
  { id: 'run-to-win-poster', title: 'Run to Win', category: 'Graphic Design', kind: 'image', src: `${img}runtowin_poster.jpg`, thumb: `${img}runtowin_poster.jpg`, width: 1200, height: 1200, alt: 'Run to Win poster from the Corona Project', description: 'Poster from the Corona Project.' },
  { id: 'winter-carnival-poster', title: 'Winter Carnival Poster', category: 'Graphic Design', kind: 'image', src: `${img}wintercarnival_poster.png`, thumb: `${img}wintercarnival_poster.png`, width: 447, height: 447, alt: 'Winter Carnival poster', description: 'Poster design for a winter carnival.' },
  { id: 'sign-board', title: 'Sign Board', category: 'Graphic Design', kind: 'image', src: `${img}sign_board.png`, thumb: `${img}sign_board.png`, width: 250, height: 250, alt: 'Sign board design', description: 'Sign board design.' },
  { id: 'christmas-greetings', title: 'Christmas Greetings', category: 'Social Media', kind: 'image', src: `${img}christmas_greetings.png`, thumb: `${img}christmas_greetings.png`, width: 447, height: 447, alt: 'Christmas greetings social media post', description: 'Social media greeting post.' },
  { id: 'sanitizer-holder-post', title: 'Sanitizer Holder Post', category: 'Social Media', kind: 'image', src: `${img}sanitizerholder_post.png`, thumb: `${img}sanitizerholder_post.png`, width: 447, height: 447, alt: 'Sanitizer holder social media post', description: 'Social media post for a sanitizer holder.' },
  { id: 'wall-hanging-post', title: 'Wall Hanging Post', category: 'Social Media', kind: 'image', src: `${img}wallhanging_post.png`, thumb: `${img}wallhanging_post.png`, width: 488, height: 409, alt: 'Wall hanging social media post', description: 'Social media post for a wall hanging.' },
  // Video dimensions are not known; the player uses a 16:9 box.
  { id: 'environmental-consultant', title: 'Environmental Consultant', category: 'Video', kind: 'video', src: 'video/environmental-consultant.mp4', thumb: '', width: 1280, height: 720, alt: 'Environmental consultant promotional video', description: 'Promotional video.' },
];
