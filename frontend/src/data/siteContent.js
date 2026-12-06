/**
 * Central CRM-ready content & image URL configuration.
 * Replace any `imageUrl` with a CMS/CRM asset URL when connecting the backend.
 */

export const HERO_SLIDES = [
  {
    id: 'vedic-astrology',
    tag: 'Vedic Astrology & Kundali',
    badgeLabel: 'Birth Chart & Dasha Analysis',
    titleMain: 'DISCOVER YOUR',
    titleAccent: 'cosmic path',
    subtitle:
      'Authentic Jyotish birth chart readings, planetary Dasha insights, and calm personal guidance for career, relationships, and life transitions.',
    imageUrl:
      'https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?auto=format&fit=crop&w=1920&q=85',
    imageAlt: 'Celestial zodiac globe and astrological markings in warm light',
    primaryCta: { label: 'Book a Consultation', to: '/contact' },
    secondaryCta: { label: 'About Us', to: '/about' },
  },
  {
    id: 'tarot-reading',
    tag: 'Intuitive Tarot Card Reading',
    badgeLabel: 'Tarot Guidance & Clarity',
    titleMain: 'UNCOVER CLARITY',
    titleAccent: 'through the cards',
    subtitle:
      'Insightful Tarot Card spreads illuminating hidden patterns, relationship questions, and aligned next steps with gentle spiritual precision.',
    imageUrl:
      'https://images.unsplash.com/photo-1637757935037-a7837f36807d?auto=format&fit=crop&w=1920&q=85',
    imageAlt: 'Vintage Tarot Card deck arranged on a warm table',
    primaryCta: { label: 'Explore Tarot Cards', to: '/tarot' },
    secondaryCta: { label: 'Schedule Reading', to: '/contact' },
  },
  {
    id: 'reiki-healing',
    tag: 'Sacred Reiki Energy Healing',
    badgeLabel: 'Chakra Balance & Sound Healing',
    titleMain: 'RESTORE PEACE',
    titleAccent: '& inner light',
    subtitle:
      'Restorative distance and in-person Reiki healing sessions to release emotional weight, calm the mind, and realign your chakra flow.',
    imageUrl:
      'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?auto=format&fit=crop&w=1920&q=85',
    imageAlt: 'Sound healing singing bowl and serene meditation sanctuary',
    primaryCta: { label: 'Explore Reiki Healing', to: '/reiki' },
    secondaryCta: { label: 'Book Healing Session', to: '/contact' },
  },
]

export const SACRED_PATHS = [
  {
    id: 'astrology',
    title: 'Vedic Astrology',
    eyebrow: 'Jyotish & Kundali',
    imageUrl:
      'https://images.unsplash.com/photo-1729335511883-29eade10006b?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Circular astrological chart with zodiac symbols',
    description:
      'In-depth birth chart reading, planetary transits, and Dasha timing for confident life decisions.',
    to: '/about',
    cta: 'Explore Astrology',
  },
  {
    id: 'tarot',
    title: 'Tarot Card Reading',
    eyebrow: 'Intuitive Guidance',
    imageUrl:
      'https://images.unsplash.com/photo-1772710333220-a782ee447d60?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Tarot cards with crystals and dried flowers',
    description:
      'Insightful spreads for love, career crossroads, and personal clarity when you seek immediate answers.',
    to: '/tarot',
    cta: 'Explore Tarot Cards',
  },
  {
    id: 'reiki',
    title: 'Reiki Healing',
    eyebrow: 'Energy Alignment',
    imageUrl:
      'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Peaceful singing bowl and Reiki healing session',
    description:
      'Restorative chakra balancing and gentle energy healing to release stress and nurture inner calm.',
    to: '/reiki',
    cta: 'Explore Reiki Healing',
  },
]

export const PAGE_MEDIA = {
  aboutHeroUrl:
    'https://images.unsplash.com/photo-1729335511883-29eade10006b?auto=format&fit=crop&w=1400&q=85',
  tarotHeroUrl:
    'https://images.unsplash.com/photo-1772710333220-a782ee447d60?auto=format&fit=crop&w=1400&q=85',
  reikiHeroUrl:
    'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?auto=format&fit=crop&w=1400&q=85',
  consultationSplitUrl:
    'https://images.unsplash.com/photo-1706714134209-bb8e32070586?auto=format&fit=crop&w=1400&q=85',
  starryBackdropUrl:
    'https://images.unsplash.com/photo-1520034475321-cbe63696469a?auto=format&fit=crop&w=1920&q=80',
}

export const TESTIMONIALS = [
  {
    id: 'ananya',
    name: 'Ananya Sharma',
    initials: 'AS',
    location: 'Jaipur, India',
    service: 'Vedic Kundali',
    quote:
      'The birth chart session brought extraordinary peace to a major career decision. Every insight felt grounded, warm, and deeply accurate.',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    initials: 'RM',
    location: 'Mumbai, India',
    service: 'Tarot Card',
    quote:
      'My Tarot Card reading illuminated patterns I had overlooked for months. I left the session feeling clear, confident, and hopeful.',
  },
  {
    id: 'priya',
    name: 'Priya Nair',
    initials: 'PN',
    location: 'Bengaluru, India',
    service: 'Reiki Healing',
    quote:
      'Two distance Reiki healing sessions lifted months of emotional heaviness. The calm energy and guidance from Divya Drishti are truly special.',
  },
  {
    id: 'kavita',
    name: 'Kavita Deshmukh',
    initials: 'KD',
    location: 'Pune, India',
    service: 'Vedic Kundali',
    quote:
      'Marriage compatibility and Dasha timelines were explained without any fear—only practical remedies and genuine spiritual warmth.',
  },
  {
    id: 'arjun',
    name: 'Arjun Malhotra',
    initials: 'AM',
    location: 'New Delhi, India',
    service: 'Tarot Card',
    quote:
      'Every card spread resonated with my business transition. Calm, empathetic, and remarkably accurate guidance from start to finish.',
  },
  {
    id: 'meera',
    name: 'Meera Joshi',
    initials: 'MJ',
    location: 'Chandigarh, India',
    service: 'Reiki Healing',
    quote:
      'After weeks of restless sleep and stress, the chakra alignment session left me feeling lighter, centered, and deeply peaceful.',
  },
]

export const ZODIAC_DATA = [
  {
    id: 'aries',
    name: 'Aries',
    sanskrit: 'Mesha',
    dates: 'Mar 21 – Apr 19',
    element: 'Fire',
    sanskritElement: 'Agni',
    ruler: 'Mars (Mangal)',
    traits: ['Courageous', 'Pioneering', 'Dynamic'],
    insight:
      'Driven by solar vitality and bold initiative, Mesha thrives when channeling fiery energy into purposeful leadership and new beginnings.',
  },
  {
    id: 'taurus',
    name: 'Taurus',
    sanskrit: 'Vrishabha',
    dates: 'Apr 20 – May 20',
    element: 'Earth',
    sanskritElement: 'Prithvi',
    ruler: 'Venus (Shukra)',
    traits: ['Grounded', 'Artistic', 'Steadfast'],
    insight:
      'Blessed by Venusian grace and quiet resilience, Vrishabha builds enduring abundance, sensory harmony, and unshakeable loyalty.',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    sanskrit: 'Mithuna',
    dates: 'May 21 – Jun 20',
    element: 'Air',
    sanskritElement: 'Vayu',
    ruler: 'Mercury (Budha)',
    traits: ['Curious', 'Expressive', 'Adaptable'],
    insight:
      'Guided by quick-witted Budha, Mithuna bridges ideas and people effortlessly when balancing mental curiosity with calm focus.',
  },
  {
    id: 'cancer',
    name: 'Cancer',
    sanskrit: 'Karka',
    dates: 'Jun 21 – Jul 22',
    element: 'Water',
    sanskritElement: 'Jala',
    ruler: 'Moon (Chandra)',
    traits: ['Intuitive', 'Nurturing', 'Empathetic'],
    insight:
      'Deeply attuned to lunar tides and emotional truth, Karka radiates protective warmth and intuitive wisdom.',
  },
  {
    id: 'leo',
    name: 'Leo',
    sanskrit: 'Simha',
    dates: 'Jul 23 – Aug 22',
    element: 'Fire',
    sanskritElement: 'Agni',
    ruler: 'Sun (Surya)',
    traits: ['Radiant', 'Generous', 'Charismatic'],
    insight:
      'Ruled by Surya itself, Simha shines brightest when leading with a generous heart, creative dignity, and unwavering authenticity.',
  },
  {
    id: 'virgo',
    name: 'Virgo',
    sanskrit: 'Kanya',
    dates: 'Aug 23 – Sep 22',
    element: 'Earth',
    sanskritElement: 'Prithvi',
    ruler: 'Mercury (Budha)',
    traits: ['Analytical', 'Devoted', 'Refined'],
    insight:
      'Blending sharp discernment with healing service, Kanya brings quiet perfection, clarity, and order to complex journeys.',
  },
  {
    id: 'libra',
    name: 'Libra',
    sanskrit: 'Tula',
    dates: 'Sep 23 – Oct 22',
    element: 'Air',
    sanskritElement: 'Vayu',
    ruler: 'Venus (Shukra)',
    traits: ['Balanced', 'Diplomatic', 'Graceful'],
    insight:
      'Symbolized by sacred scales, Tula seeks beauty, fairness, and soulful equilibrium in partnerships and life choices.',
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    sanskrit: 'Vrishchika',
    dates: 'Oct 23 – Nov 21',
    element: 'Water',
    sanskritElement: 'Jala',
    ruler: 'Mars (Mangal)',
    traits: ['Transformative', 'Deep', 'Magnetic'],
    insight:
      'Possessing fearless emotional depth, Vrishchika turns inner challenges into profound spiritual rebirth and resilience.',
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    sanskrit: 'Dhanu',
    dates: 'Nov 22 – Dec 21',
    element: 'Fire',
    sanskritElement: 'Agni',
    ruler: 'Jupiter (Guru)',
    traits: ['Philosophical', 'Optimistic', 'Truth-Seeker'],
    insight:
      'Illuminated by Guru Brihaspati, Dhanu aims its arrow toward higher wisdom, dharma, and expansive horizons.',
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    sanskrit: 'Makara',
    dates: 'Dec 22 – Jan 19',
    element: 'Earth',
    sanskritElement: 'Prithvi',
    ruler: 'Saturn (Shani)',
    traits: ['Disciplined', 'Ambitious', 'Wise'],
    insight:
      'Tempered by karmic Shani, Makara climbs steadily toward lasting mastery through patience, integrity, and quiet resolve.',
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    sanskrit: 'Kumbha',
    dates: 'Jan 20 – Feb 18',
    element: 'Air',
    sanskritElement: 'Vayu',
    ruler: 'Saturn (Shani)',
    traits: ['Visionary', 'Humanitarian', 'Original'],
    insight:
      'Carrying the sacred vessel of knowledge, Kumbha channels independent insight toward collective upliftment and innovation.',
  },
  {
    id: 'pisces',
    name: 'Pisces',
    sanskrit: 'Meena',
    dates: 'Feb 19 – Mar 20',
    element: 'Water',
    sanskritElement: 'Jala',
    ruler: 'Jupiter (Guru)',
    traits: ['Mystical', 'Compassionate', 'Dreamer'],
    insight:
      'The final Rashi of cosmic dissolution, Meena bridges intuition, boundless empathy, and serene spiritual devotion.',
  },
]

export const BLOG_POSTS = [
  {
    id: 'vedic-dasha-guide',
    category: 'Vedic Astrology',
    date: 'Dec 04, 2026',
    readTime: '5 min read',
    author: 'Acharya Divya Drishti',
    title: 'Understanding Mahadasha & Planetary Timing in Vedic Kundali',
    excerpt:
      'Discover how Vimshottari Dasha cycles illuminate periods of career growth, inner reflection, and auspicious life turning points.',
    imageUrl:
      'https://images.unsplash.com/photo-1532968961962-8a0cb3a2d4f5?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Celestial zodiac globe representing Vedic astrology cycles',
    quote:
      'Time in Jyotish is never an enemy—each planetary Dasha arrives as a teacher guiding your next chapter.',
    takeaways: [
      'Mahadasha reveals the overarching theme of a multi-year life chapter.',
      'Antardasha refines yearly shifts in career, finances, and relationships.',
      'Simple Vedic remedies help harmonize intense planetary transitions calmly.',
    ],
    sections: [
      {
        heading: 'The Living Clock of Your Birth Chart',
        body: 'In classical Jyotish, your birth chart is not static—it unfolds through time via planetary periods known as Mahadasha and Antardasha. Determined by the exact Nakshatra degree of your Moon at birth, the Vimshottari Dasha sequence assigns each planet a dedicated window to express its karma and gifts.',
      },
      {
        heading: 'Navigating Challenging Transitions With Clarity',
        body: 'Rather than creating fear around intense transits like Saturn (Shani) or Rahu periods, understanding your active Dasha helps you align your effort with the natural rhythm of time—knowing when to build patiently, when to reflect, and when to step boldly into new opportunities.',
      },
      {
        heading: 'Aligning Career, Marriage & Spiritual Growth',
        body: 'During a personal Vedic consultation at Divya Drishti, we map your upcoming Dasha shifts alongside practical, grounded remedies—mantra, charity, and mindful timing—so you move through every season with quiet confidence.',
      },
    ],
    ctaLabel: 'Book Vedic Consultation',
    ctaTo: '/contact',
  },
  {
    id: 'tarot-intuition-clarity',
    category: 'Tarot Card',
    date: 'Nov 28, 2026',
    readTime: '4 min read',
    author: 'Divya Drishti Editorial',
    title: 'How Tarot Cards Reflect Your Subconscious & Guide Clear Choices',
    excerpt:
      'Tarot is less about rigid fortune-telling and more about mirroring hidden emotional patterns so you can choose your next step wisely.',
    imageUrl:
      'https://images.unsplash.com/photo-1637757935037-a7837f36807d?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Vintage Tarot Card deck laid out for intuitive guidance',
    quote:
      'The cards never take away your free will—they hold up a luminous mirror to the wisdom already within you.',
    takeaways: [
      'Major Arcana cards reveal pivotal life lessons and soul-level shifts.',
      'Asking open-ended questions yields far clearer guidance than yes/no prompts.',
      'Tarot empowers grounded action across love, work, and inner clarity.',
    ],
    sections: [
      {
        heading: 'Symbols That Speak to Your Intuition',
        body: 'Every card in the Major and Minor Arcana speaks in timeless symbols—archetypes of hope, transition, courage, and quiet discernment. When drawn thoughtfully, a spread illuminates what your busy daily mind may have overlooked.',
      },
      {
        heading: 'Reframing Uncertainty Into Clear Action',
        body: 'Whether you are standing at a relationship crossroads or weighing a career leap, a mindful Tarot Card reading shifts you out of anxious overthinking into clear, empowering questions and realistic next steps.',
      },
      {
        heading: 'Our Bright & Grounded Approach',
        body: 'At Divya Drishti, every Tarot session is held in a warm, supportive space focused on emotional reassurance, honest perspective, and practical clarity tailored to your immediate concern.',
      },
    ],
    ctaLabel: 'Explore Tarot Readings',
    ctaTo: '/tarot',
  },
  {
    id: 'reiki-chakra-balance',
    category: 'Reiki Healing',
    date: 'Nov 19, 2026',
    readTime: '6 min read',
    author: 'Divya Drishti Healing Desk',
    title: 'Restoring Calm & Chakra Harmony Through Distance Reiki Healing',
    excerpt:
      'Learn how gentle universal life-force energy dissolves emotional stress, quiets an overactive mind, and supports natural vitality.',
    imageUrl:
      'https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?auto=format&fit=crop&w=1600&q=85',
    imageAlt: 'Brass Tibetan singing bowl in a serene Reiki healing sanctuary',
    quote:
      'When your energy settles back into harmony, peace ceases to be something you chase—it becomes your natural state.',
    takeaways: [
      'Reiki gently calms the nervous system and clears energetic stagnation.',
      'Distance Reiki works seamlessly across cities and time zones.',
      'Post-session breathwork and hydration deepen emotional restoration.',
    ],
    sections: [
      {
        heading: 'How Stress Settles in Subtle Energy Centers',
        body: 'When life feels rushed or emotionally heavy, tension often lingers quietly across the body’s seven chakras. Reiki channels gentle universal life-force energy to soften these blockages and invite deep restorative calm.',
      },
      {
        heading: 'Why Distance Reiki Works Effortlessly',
        body: 'Because subtle energy is not bound by physical walls, distance Reiki sessions deliver the same soothing warmth, grounding stillness, and emotional release from the comfort of your own quiet room.',
      },
      {
        heading: 'Integrating Peace Into Everyday Life',
        body: 'Pairing a healing session with mindful breathwork and gentle intention leaves seekers feeling lighter, sleeping more deeply, and moving through daily decisions with renewed clarity.',
      },
    ],
    ctaLabel: 'Explore Reiki Healing',
    ctaTo: '/reiki',
  },
]
