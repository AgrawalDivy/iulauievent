// ─────────────────────────────────────────────────────────────
// Single source of truth for all event content.
// ✓ CONFIRMED  = taken from the official flyer / IUL + AIU sites.
// ~ INDICATIVE = placeholder, realistic, to be replaced by the
//                organising team (agenda, fees, some dates, committee).
// ─────────────────────────────────────────────────────────────

export const EVENT = {
  // ✓ CONFIRMED
  name: "Vice Chancellor's Meet 2026–27",
  series: 'AIU North Zone',
  fullName: "AIU North Zone Vice Chancellor's Meet 2026–27",
  dates: '16–17 March 2027',
  datesShort: '16–17 Mar 2027',
  host: 'Integral University, Lucknow',
  hostShort: 'Integral University',
  convenedBy: 'Association of Indian Universities',
  city: 'Lucknow, India',
  tagline:
    "The North Zone Vice Chancellors' Meet of the Association of Indian Universities, hosted by Integral University, Lucknow.",
}

// Navigation adapted from the reference conference site's routes
export const NAV = [
  { label: 'About', to: '/about' },
  { label: 'Important Dates', to: '/important-dates' },
  { label: 'Committee', to: '/committee' },
  { label: 'Sponsorship', to: '/sponsorship' },
  { label: 'How to Reach', to: '/how-to-reach' },
  { label: 'Contact', to: '/contact' },
]

// ✓ CONFIRMED stats
export const STATS = [
  { value: '16–17', label: 'March 2027' },
  { value: '02', label: 'Days' },
  { value: 'A+', label: 'NAAC Accredited' },
  { value: 'AIU', label: 'North Zone Meet' },
]

// Accreditations & rankings — rank + sub-label per badge
export const ACCREDITATIONS = [
  { label: 'NAAC A+', sub: 'Score 3.40 / 4.0', highlight: true },
  { label: 'NIRF 101–150', sub: 'Overall 2025' },
  { label: 'IIRF 7th UP', sub: '55th India' },
  { label: 'WURI 195th', sub: 'Global Top 500' },
  { label: 'SCImago 150th', sub: 'India' },
  { label: 'QS I-Gauge', sub: 'Diamond Rating' },
  { label: 'THE Impact', sub: '1001–1500' },
  { label: 'NBA Accredited', sub: 'CSE + MBA' },
  { label: 'NABH Hospital', sub: '1,100 Beds' },
  { label: 'ICAR Accredited', sub: 'Agriculture' },
  { label: 'SIRO + PFRI', sub: '2025 Recognition' },
]

// ~ INDICATIVE — about copy (flyer gives no theme text)
export const ABOUT = {
  heading: 'North Zone, in one chamber.',
  lead: 'Convened by the Association of Indian Universities and hosted by Integral University, the North Zone Vice Chancellors’ Meet brings the heads of the region’s universities together for two days of dialogue on the direction of higher education.',
  body: 'The Meet is a working convening — candid sessions in place of ceremony, where the people who lead universities set a shared agenda for research, governance and access across the North Zone.',
}

// ~ INDICATIVE — programme pillars (no official agenda yet)
export const PILLARS = [
  { no: '01', title: 'Research & Funding', desc: 'Building research economies inside public institutions.' },
  { no: '02', title: 'Governance & Autonomy', desc: 'Accountability and the modern academic senate.' },
  { no: '03', title: 'Access at Scale', desc: 'The next hundred million learners, without dilution.' },
]

// ~ INDICATIVE conference schedule (final agenda set by the organising committee)
export const SCHEDULE = [
  {
    day: 'Day One',
    date: '16 March 2027',
    theme: 'Inaugural & Policy',
    sessions: [
      { time: '09:00', title: 'Registration & Welcome Tea', detail: 'Delegate check-in and kit collection' },
      { time: '10:00', title: 'Inaugural Session', detail: 'Lamp lighting, welcome address and keynote' },
      { time: '11:30', title: 'General Session I', detail: 'Policy directions for Indian higher education' },
      { time: '13:00', title: 'Lunch', detail: 'Networking lunch' },
      { time: '14:30', title: 'Business Session', detail: 'Zonal priorities and working agenda' },
      { time: '19:30', title: 'Cultural Evening & Dinner', detail: 'Hosted by Integral University' },
    ],
  },
  {
    day: 'Day Two',
    date: '17 March 2027',
    theme: 'Research & Resolutions',
    sessions: [
      { time: '09:30', title: 'General Session II', detail: 'Research, innovation and funding' },
      { time: '11:00', title: 'Panel Discussion', detail: 'Internationalisation and global collaboration' },
      { time: '13:00', title: 'Lunch', detail: 'Networking lunch' },
      { time: '14:00', title: 'AIU General Body Meeting', detail: 'North Zone business and deliberations' },
      { time: '16:00', title: 'Valedictory Session', detail: 'Adoption of resolutions and vote of thanks' },
      { time: '17:30', title: 'Campus Tour & Departure', detail: 'Guided tour of Integral University' },
    ],
  },
]

// ~ INDICATIVE dates (only the Meet dates are confirmed)
export const DATES = [
  { date: '01 December 2026', event: 'Registration Opens', indicative: true },
  { date: '28 February 2027', event: 'Registration Deadline', indicative: true },
  { date: '10 March 2027', event: 'Programme Announced', indicative: true },
  { date: '16–17 March 2027', event: 'The Meet', indicative: false },
]

// Mixed — officer names/contacts ✓ CONFIRMED (flyer); committee roles ~ INDICATIVE structure
export const COMMITTEE = [
  {
    role: 'Host University Vice Chancellor',
    name: 'Prof. Furqan Qamar',
    org: 'Integral University, Lucknow',
    phone: '+91 98102 45019',
    email: 'vc@iul.ac.in',
    img: '/assets/people/furqan.opt.jpg',
  },
  {
    role: 'Host University Nodal Officer',
    name: 'Prof. Mohammed Haris Siddiqui',
    org: 'Registrar, Integral University',
    phone: '+91 94554 55786',
    email: 'registrar@iul.ac.in',
    img: '/assets/people/registrar.opt.jpg',
  },
  {
    role: 'AIU Nodal Officer',
    name: 'Dr. Vijendra Kumar',
    org: 'Association of Indian Universities',
    phone: '+91 70420 49614',
    email: 'meetings@aiu.ac.in',
  },
]

// Officers = same confirmed contacts, used in the contact block
export const OFFICERS = COMMITTEE

// ✓ CONFIRMED travel facts (from reference "how to reach")
export const VENUE = {
  name: 'Integral University',
  address: 'Kursi Road, Lucknow, Uttar Pradesh — 226026',
  airport: {
    label: 'By Air',
    text: 'Chaudhary Charan Singh International Airport (LKO), Lucknow — taxis are available to the campus on Kursi Road.',
  },
  road: {
    label: 'By Road',
    text: 'The campus is on Kursi Road and is well-marked; navigate easily via Google Maps.',
  },
  rail: {
    label: 'By Rail',
    text: 'Lucknow (Charbagh) and Gomti Nagar are the nearest major railway stations.',
  },
}

// ~ INDICATIVE registration (modelled on the reference registration flow)
export const REGISTRATION = {
  note: 'Please register online using the form below. The following registration categories apply. Fees shown are indicative and will be confirmed by the organising committee.',
  schedule: '16th & 17th March 2027',
  scheduleTime: '10:00 AM – 05:00 PM',
  window: '1st Dec 2026 – 28th Feb 2027',
  audience:
    'Designed for Vice Chancellors, Pro-Vice Chancellors, Registrars and senior academic leaders of universities across the North Zone of the Association of Indian Universities.',
  categories: [
    { id: 'vc', label: 'Vice Chancellor (Delegate)', fee: 'By Invitation', amount: 0, indicative: true },
    { id: 'officer', label: 'University Officer / Faculty', fee: '₹ 2,000', amount: 2000, indicative: true },
    { id: 'accompanying', label: 'Accompanying Person', fee: '₹ 1,000', amount: 1000, indicative: true },
  ],
}

export const DESIGNATIONS = [
  'Vice Chancellor', 'Pro-Vice Chancellor', 'Registrar', 'Director', 'Dean',
  'Professor', 'Associate Professor', 'Assistant Professor', 'Officer', 'Other',
]

export const STATES = [
  'Uttar Pradesh', 'Delhi', 'Haryana', 'Punjab', 'Rajasthan', 'Uttarakhand',
  'Himachal Pradesh', 'Jammu & Kashmir', 'Chandigarh', 'Madhya Pradesh', 'Bihar',
  'Jharkhand', 'Chhattisgarh', 'Other',
]

export const CONTACT_EMAILS = {
  general: 'vc@iul.ac.in',
  registrar: 'registrar@iul.ac.in',
  aiu: 'meetings@aiu.ac.in',
}

// ~ INDICATIVE — objectives for the About page
export const OBJECTIVES = [
  'Set a shared agenda for research, governance and access across the North Zone.',
  'Strengthen collaboration between universities and the Association of Indian Universities.',
  'Exchange best practice on autonomy, accreditation and institutional leadership.',
  'Advance the implementation of national education priorities across member institutions.',
]

// Committee — ✓ confirmed officers held in named roles; others ~ to be announced
export const COMMITTEE_GROUPS = [
  {
    title: 'Chief Patron',
    members: [{ name: 'To be announced', org: 'Chancellor, Integral University' }],
  },
  {
    title: 'Patron',
    members: [{ name: 'Prof. Furqan Qamar', org: 'Vice Chancellor, Integral University', confirmed: true }],
  },
  {
    title: 'Organizing Secretary',
    members: [{ name: 'Prof. Mohammed Haris Siddiqui', org: 'Registrar, Integral University', confirmed: true }],
  },
  {
    title: 'AIU Coordination',
    members: [{ name: 'Dr. Vijendra Kumar', org: 'Nodal Officer, Association of Indian Universities', confirmed: true }],
  },
]

// ✓ Patrons — Integral University leadership (host institution), from the IUL committee data
export const PATRONS = [
  {
    title: 'Chief Patron',
    members: [
      { name: 'Prof. S. W. Akhtar', office: 'Founder & Hon’ble Chancellor, Integral University', img: '/assets/people/chancellor.opt.jpg' },
    ],
  },
  {
    title: 'Patrons',
    members: [
      { name: 'Dr. Syed Nadeem Akhtar', office: 'Pro-Chancellor, Integral University', img: '/assets/people/nadeem.opt.jpg' },
      { name: 'Dr. Syed Mohammad Fauzan Akhtar', office: 'Additional Pro Chancellor (IIMSR), Integral University', img: '/assets/people/fauzan.opt.jpg' },
      { name: 'Mr. Syed Adnan Akhtar', office: 'Additional Pro Chancellor (IIPSR), Integral University', img: '/assets/people/adnan.opt.jpg' },
      { name: 'Dr. Nida Fatima', office: 'Additional Pro Chancellor (ISF-CIED), Integral University', img: '/assets/people/nida.opt.jpg' },
      { name: 'Prof. Furqan Qamar', office: 'Vice Chancellor, Integral University', img: '/assets/people/furqan.opt.jpg' },
      { name: 'Prof. Mohd. Haris Siddiqui', office: 'Registrar, Integral University', img: '/assets/people/registrar.opt.jpg' },
    ],
  },
  {
    title: 'Co-Patrons',
    members: [
      { name: 'Prof. Abdul Rahman Khan', office: 'Controller of Examinations, Integral University', img: '/assets/people/abdurrahman.opt.jpg' },
      { name: 'Prof. Syed Aqeel Ahmad', office: 'Director, HRDC, Integral University', img: '/assets/people/aqeel.opt.jpg' },
      { name: 'Prof. Sunil Kumar', office: 'Dean, Faculty of Engineering & IT, Integral University', img: '/assets/people/sunil.opt.jpg' },
      { name: 'Prof. Wahajul Haq', office: 'Dean, Doctoral Studies, Integral University' },
      { name: 'Dr. Atif Siddiqui', office: 'Dy. Director, Academics & Admission, Integral University', img: '/assets/people/atif.opt.jpg' },
      { name: 'Prof. Mohammad Faisal', office: 'Provost & HoD, Computer Application, Integral University' },
      { name: 'Prof. Naseem Ahmed Jafri', office: 'Chief Proctor & Dean, Faculty of Law, Integral University', img: '/assets/people/naseem.opt.jpg' },
      { name: 'Er. Mohd Sufiyan Abbasi', office: 'Director of Procurement, Integral University', img: '/assets/people/sufiyan.opt.jpg' },
      { name: 'Mr. Ahmad Raza', office: 'Treasurer, Integral University', img: '/assets/people/ahmadraza.opt.jpg' },
    ],
  },
]

// ~ INDICATIVE sub-committees (roles only; members to be announced)
export const SUB_COMMITTEES = [
  'Registration, Kit & Certificates',
  'Transport & Accommodation',
  'Technical Sessions & Programme',
  'Media, Documentation & Web',
  'Catering & Refreshment',
  'Stage, Logistics & Hospitality',
]

// ~ INDICATIVE sponsorship tiers (modelled on the reference sponsorship page)
export const SPONSORSHIP = {
  intro:
    'Partner with the AIU North Zone Vice Chancellor’s Meet 2026–27 and connect with the leadership of the region’s universities. The following partnership tiers are indicative and can be tailored by the organising committee.',
  tiers: [
    {
      name: 'Platinum Partner',
      amount: '₹ 5,00,000',
      perks: ['Prime branding across the venue & stage', 'Full-page in the Meet souvenir', 'Exhibition space', 'Delegate passes (up to 6)', 'Logo on website & collaterals'],
      featured: true,
    },
    {
      name: 'Gold Partner',
      amount: '₹ 3,00,000',
      perks: ['Branding at the venue', 'Half-page in the souvenir', 'Exhibition space', 'Delegate passes (up to 4)', 'Logo on website'],
    },
    {
      name: 'Silver Partner',
      amount: '₹ 1,50,000',
      perks: ['Branding at select sessions', 'Quarter-page in the souvenir', 'Delegate passes (up to 2)', 'Logo on website'],
    },
  ],
  note: 'All tiers are indicative and subject to confirmation. For a customised partnership, contact the organising committee.',
}

// Page header meta (title + kicker + background image)
export const PAGES = {
  about: { kicker: 'About', title: 'About the Meet', image: '/assets/campus2.jpg' },
  committee: { kicker: 'Organising Committee', title: 'Committee', image: '/assets/campus1.jpg' },
  dates: { kicker: 'Schedule', title: 'Important Dates', image: '/assets/campus-solar.jpg' },
  sponsorship: { kicker: 'Partner With Us', title: 'Sponsorship', image: '/assets/campus2.jpg' },
  venue: { kicker: 'Venue & Travel', title: 'How to Reach', image: '/assets/campus-solar.jpg' },
  contact: { kicker: 'Get in Touch', title: 'Contact', image: '/assets/campus1.jpg' },
}

// Google Maps embed (keyless) for the venue
export const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14223.965226438537!2d81.00664195208991!3d26.967174619523348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bff2addd9b239%3A0xc21a9bbd557936ec!2sIntegral%20University!5e0!3m2!1sen!2sin!4v1796187793153!5m2!1sen!2sin'
