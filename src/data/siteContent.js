export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Stack', href: '#stack' },
  { label: 'Signal', href: '#signal' },
  { label: 'Pricing', href: '#pricing' },
]

export const tickerItems = [
  'PIXEL GRID',
  'SCROLL FX',
  'SAVE STATE UI',
  'STICKER STACKS',
  'BROWSER CHROME',
  'ARCADE CTA',
]

export const steps = [
  {
    number: '01',
    title: 'Boot the scene',
    copy: 'Start with a faux desktop frame, a visible grid, and a strong palette so every section looks like part of the same cartridge.',
  },
  {
    number: '02',
    title: 'Layer the stickers',
    copy: 'Mix badges, icons, and clipped-corner cards to get that scrapbook-meets-game-menu feeling the reference leans on.',
  },
  {
    number: '03',
    title: 'Animate the route',
    copy: 'Use parallax, reveals, and accordion transitions so the page feels playable instead of static.',
  },
]

export const features = [
  {
    title: 'Browser Window Hero',
    copy: 'Retro chrome, large headline, and a stacked pixel illustration that moves slightly with scroll.',
    badge: 'UI',
  },
  {
    title: 'Sticker Cloud',
    copy: 'Floating tags, counters, and micro-panels that break the grid without making the layout messy.',
    badge: 'FX',
  },
  {
    title: 'Quest Board Sections',
    copy: 'Each content block reads like a mission card: headline, reward, and one strong visual anchor.',
    badge: 'FLOW',
  },
  {
    title: 'Responsive Arcade Footer',
    copy: 'Dense black footer, pixel skyline trim, and a final CTA that lands like a boss screen.',
    badge: 'END',
  },
]

export const quotes = [
  {
    name: 'Jordan',
    role: 'Founder / Demo build',
    quote: 'It feels like a product site and a game menu at the same time. That tension is exactly why it sticks.',
    messageFit: '98%',
    proofPoints: '3',
    notes: ['Clear hierarchy', 'Reads as one system', 'Retro, not dated'],
  },
  {
    name: 'Mina',
    role: 'Creative dev',
    quote: 'The transitions make the page read as one continuous environment instead of disconnected blocks.',
    messageFit: '96%',
    proofPoints: '4',
    notes: ['Continuous flow', 'Transitions connect', 'Motion stays usable'],
  },
  {
    name: 'Ari',
    role: 'Brand designer',
    quote: 'The browser frame and sticker chaos give it nostalgia, but the layout still feels modern enough to ship.',
    messageFit: '97%',
    proofPoints: '5',
    notes: ['Nostalgia lands', 'Modern enough to ship', 'Visual language holds'],
  },
]

export const plans = [
  {
    name: 'Starter',
    monthlyPrice: '€19',
    annualPrice: '€15',
    annualSavings: 'Save €48 yearly',
    priceSuffix: '/month',
    modeLabel: 'Solo launch',
    copy: 'One-page retro landing page with core motion and responsive polish.',
    cta: 'Start Run',
    features: ['Responsive build', 'Motion transitions', 'Tailwind component system'],
  },
  {
    name: 'Squad',
    monthlyPrice: '€42',
    annualPrice: '€34',
    annualSavings: 'Save €96 yearly',
    priceSuffix: '/month',
    modeLabel: 'Team system',
    copy: 'Expanded sections, sticker system, custom transitions, and reusable component patterns.',
    cta: 'Join Party',
    featured: true,
    features: ['Expanded sections', 'Sticker system', 'Reusable patterns'],
  },
  {
    name: 'Boss Mode',
    monthlyPrice: '€77',
    annualPrice: '€63',
    annualSavings: 'Save €168 yearly',
    priceSuffix: '/month',
    modeLabel: 'Campaign push',
    copy: 'Advanced motion scenes, launch-ready copy blocks, and extra promo surfaces for campaigns.',
    cta: 'Beat Level',
    features: ['Advanced motion scenes', 'Launch-ready copy', 'Promo surfaces'],
  },
]

export const faqs = [
  {
    question: 'Why React + Vite for this style?',
    answer:
      'It gives you full control over layout and timing. That matters when the design depends on layered motion, clipped cards, and precise transitions.',
  },
  {
    question: 'Where does Tailwind help here?',
    answer:
      'Utility classes make the responsive spacing and visual rhythm fast to iterate, while custom CSS handles the pixel-specific effects and marquee details.',
  },
  {
    question: 'Can this stay performant with animation?',
    answer:
      'Yes, if motion stays mostly on transforms and opacity. This build keeps the expensive effects lightweight and avoids over-animating every element.',
  },
  {
    question: 'Could this become a full product site?',
    answer:
      'Yes. The current structure is already set up like a reusable system: hero, process, feature board, proof, pricing, FAQ, and footer CTA.',
  },
]
