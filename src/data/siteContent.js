export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Process', href: '#stack' },
  { label: 'Coverage', href: '#signal' },
  { label: 'Plans', href: '#pricing' },
]

export const tickerItems = [
  'ROOF SCANS',
  'SOLAR CHECKS',
  'THERMAL PASSES',
  'ORTHO MAPS',
  'PILOT NETWORK',
  '48H DELIVERY',
]

export const steps = [
  {
    number: '01',
    title: 'Brief the site',
    copy: 'Drop a pin, choose the inspection goal, and attach access notes so the flight path is approved before anyone travels.',
  },
  {
    number: '02',
    title: 'Launch the route',
    copy: 'Licensed pilots capture roofs, facades, and hard-to-reach assets with repeatable paths, safety checks, and live weather review.',
  },
  {
    number: '03',
    title: 'Review the findings',
    copy: 'Receive stitched maps, thermal overlays, and issue annotations in a dashboard your ops team can share the same day.',
  },
]

export const features = [
  {
    title: 'Roof Health Surveys',
    copy: 'Spot punctures, ponding, cracked flashing, and wear patterns without sending crews across every surface.',
    badge: 'ROOF',
  },
  {
    title: 'Solar Field Checks',
    copy: 'Verify panel alignment, hot cells, and row-level anomalies across large arrays in a single repeatable mission.',
    badge: 'ENERGY',
  },
  {
    title: 'Facade And Tower Passes',
    copy: 'Inspect vertical assets, difficult elevations, and exposed structure without lifts blocking the site all day.',
    badge: 'ACCESS',
  },
  {
    title: 'Thermal Leak Detection',
    copy: 'Overlay heat signatures on captured imagery to surface moisture intrusion, insulation gaps, and electrical risk.',
    badge: 'THERM',
  },
]

export const quotes = [
  {
    name: 'Leah',
    role: 'Facilities manager / Retail portfolio',
    quote: 'We stopped sending vendors to climb every roof. The report shows what matters and gives us proof we can forward immediately.',
    messageFit: '97%',
    proofPoints: '3',
    notes: ['Vendor trips reduced', 'Photo evidence attached', 'Easy to forward'],
  },
  {
    name: 'Owen',
    role: 'Operations lead / Solar installer',
    quote: 'The thermal layer helped us find underperforming strings before the client noticed a drop in output.',
    messageFit: '95%',
    proofPoints: '4',
    notes: ['Thermal anomalies found', 'Faster maintenance queue', 'Output risk flagged'],
  },
  {
    name: 'Priya',
    role: 'Asset director / Logistics campus',
    quote: 'We booked three warehouses in one week and finally had one reporting format across all sites.',
    messageFit: '98%',
    proofPoints: '5',
    notes: ['Multi-site rollout', 'Consistent reporting', 'Clear issue priority'],
  },
]

export const plans = [
  {
    name: 'Site',
    monthlyPrice: '€39',
    annualPrice: '€31',
    annualSavings: 'Save €96 yearly',
    priceSuffix: '/month',
    modeLabel: 'One property',
    copy: 'Recurring drone checks for a single active site with issue summaries and downloadable inspection reports.',
    cta: 'Book Site',
    features: ['1 active site', 'Quarterly survey slots', 'PDF issue reports'],
  },
  {
    name: 'Fleet',
    monthlyPrice: '€89',
    annualPrice: '€71',
    annualSavings: 'Save €216 yearly',
    priceSuffix: '/month',
    modeLabel: 'Growing portfolio',
    copy: 'Coverage for multiple locations with thermal add-ons, trend history, and shared access for operations teams.',
    cta: 'Open Fleet',
    featured: true,
    features: ['5 active sites', 'Thermal overlays', 'Shared team workspace'],
  },
  {
    name: 'Command',
    monthlyPrice: '€149',
    annualPrice: '€119',
    annualSavings: 'Save €360 yearly',
    priceSuffix: '/month',
    modeLabel: 'Regional ops',
    copy: 'Enterprise scheduling, repeat mission templates, and priority review for distributed property or energy teams.',
    cta: 'Talk Ops',
    features: ['Unlimited sites', 'Priority review', 'Repeat mission templates'],
  },
]

export const faqs = [
  {
    question: 'Do you handle flight permissions and pilot compliance?',
    answer:
      'Yes. SkyGrid schedules licensed local pilots, checks airspace constraints, and confirms the paperwork required for the mission profile before dispatch.',
  },
  {
    question: 'What happens if weather interrupts the survey?',
    answer:
      'If wind, rain, or light conditions compromise capture quality, the flight is rescheduled into the next safe window at no extra charge.',
  },
  {
    question: 'How fast do we get the report and imagery?',
    answer:
      'Standard delivery lands within 48 hours, and priority plans move urgent reviews faster when a site issue needs same-week action.',
  },
  {
    question: 'Can your team work with our maintenance vendors?',
    answer:
      'Yes. Reports are built to be shareable, with annotated photos, map views, and issue lists that vendors can use to scope repairs without a second visit.',
  },
]
