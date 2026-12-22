import {
  Article,
  ArticleCategory,
  CareerRole,
  FAQItem,
  GalleryFrame,
  OfficeLocation,
  PartnerItem,
  Project,
  ProjectCategory,
  Service,
  TeamMember,
  TestimonialItem,
} from "@/types/content";

const UNSPLASH_LICENSE = "Unsplash License (local optimized copy)";

function img(
  id: string,
  alt: string,
  width: number,
  height: number,
  aspectRatio: string,
  focalPoint = "50% 50%",
  caption?: string
) {
  return {
    src: `/assets/optimized/${id}.webp`,
    alt,
    width,
    height,
    aspectRatio,
    focalPoint,
    caption,
    credit: "Unsplash License",
    license: UNSPLASH_LICENSE,
  };
}

export const projectCategories: ProjectCategory[] = [
  {
    id: "commercial",
    slug: "commercial",
    name: "Commercial",
    description: "Launch films, product narratives, and broadcast campaigns built for brand clarity.",
  },
  {
    id: "documentary",
    slug: "documentary",
    name: "Documentary",
    description: "Observational portraits, institutional stories, and short-form nonfiction cinema.",
  },
  {
    id: "music-video",
    slug: "music-video",
    name: "Music Video",
    description: "Performance films and visual essays directed in close collaboration with artists.",
  },
  {
    id: "brand-film",
    slug: "brand-film",
    name: "Brand Film",
    description: "Longer-horizon films that articulate craft, culture, and founding convictions.",
  },
  {
    id: "event",
    slug: "event",
    name: "Event",
    description: "Multi-camera live coverage, stage documentation, and rapid turnaround recaps.",
  },
];

export const projects: Project[] = [
  {
    id: "meridian-drift",
    slug: "meridian-drift",
    title: "Meridian Drift",
    subtitle: "An observational study of coastal acoustics and quiet winter weather.",
    summary:
      "Short documentary filmed over eleven days along northern harbors, pairing restrained camera movement with layered location sound.",
    description:
      "Meridian Drift follows field recordists collecting low-frequency harbor ambience before dawn. Shot primarily with available twilight and portable tungsten practicals, the film prioritizes atmosphere over rapid exposition.",
    categoryIds: ["documentary", "brand-film"],
    clientLabel: "Demo Commission: Harbor Archive Collective",
    year: 2026,
    productionDate: "2026-02-14",
    runtime: "14:20",
    format: "4K Anamorphic Digital",
    location: "North Coast & London",
    coverImage: img(
      "project-meridian",
      "Atmospheric landscape captured in muted twilight tones for Meridian Drift",
      1600,
      1000,
      "16 / 10",
      "50% 50%",
      "Unit A twilight frame captured before coastal fog closed the harbor."
    ),
    posterImage: img(
      "hero-studio-set",
      "Soundstage monitor preview for Meridian Drift showreel cut",
      1600,
      900,
      "16 / 9"
    ),
    heroVideo: {
      mp4: "/assets/videos/slatehouse-reel.mp4",
      webm: "/assets/videos/slatehouse-reel.webm",
      captionsVtt: "/assets/videos/slatehouse-reel.vtt",
      label: "Motion reel preview assembled from studio stills",
      isPreviewReel: true,
    },
    gallery: [
      img("hero-editorial-frame", "Lighting rig preparation during studio interview setup", 1600, 900, "16 / 9"),
      img("journal-location-sound", "Condenser microphone setup for voice-over room tone", 1400, 875, "16 / 10"),
      img("service-color-grading", "Color suite review pass balancing slate shadows and warm skin", 1400, 900, "16 / 10"),
    ],
    credits: [
      { role: "Director", name: "Tomas Lindholm", teamSlug: "tomas-lindholm" },
      { role: "Director of Photography", name: "Marcus Chen", teamSlug: "marcus-chen" },
      { role: "Executive Producer", name: "Elena Vance", teamSlug: "elena-vance" },
      { role: "Lead Colorist", name: "Priya Nair", teamSlug: "priya-nair" },
    ],
    deliverables: [
      "14-minute festival master (4K ProRes 4444)",
      "90-second theatrical teaser cut",
      "5.1 surround and stereo broadcast mixes",
      "24 captioned archival stills",
    ],
    caseStudySections: [
      {
        id: "brief",
        heading: "The Brief",
        body: [
          "The archive team requested a quiet, tactile film capable of sitting comfortably inside a gallery installation as well as online screening rooms.",
          "Rather than scripting heavy narration, we built the structure around environmental sound stems captured alongside the picture crew.",
        ],
      },
      {
        id: "approach",
        heading: "Production Methodology",
        body: [
          "A compact four-person unit kept movement nimble across tide changes. One prime lens set maintained tonal consistency from misty exteriors to interview interiors.",
          "Daily checksum backups and proxy syncs allowed our London edit bay to shape pacing while location shooting was still underway.",
        ],
        image: img("service-post-production", "Offline editorial room assembling dailies", 1400, 900, "16 / 10"),
      },
    ],
    featured: true,
    relatedProjectIds: ["glass-harbor", "monochrome-session", "night-transit"],
    seoTitle: "Meridian Drift | Documentary Case Study | Slatehouse",
    seoDescription: "Observational documentary production case study by Slatehouse (demo project).",
    ogImage: "/assets/optimized/project-meridian.webp",
    draftStatus: "published",
    publishedAt: "2026-03-04",
  },
  {
    id: "night-transit",
    slug: "night-transit",
    title: "Night Transit",
    subtitle: "Controlled studio reflections and measured pacing for a flagship launch film.",
    summary:
      "Commercial production emphasizing sculptural silhouette, tungsten edge lighting, and minimal visual clutter.",
    description:
      "Night Transit strips automotive storytelling back to geometry, sound, and shadow. Filmed inside a darkened stage with overhead diffused light strips, each frame reads like a still study in motion.",
    categoryIds: ["commercial"],
    clientLabel: "Demo Commission: Halcyon Mobility",
    year: 2026,
    productionDate: "2026-01-19",
    runtime: "01:45",
    format: "6K Large Format",
    location: "Los Angeles",
    coverImage: img(
      "project-velvet-hour",
      "Moody automotive surface illuminated with controlled studio light",
      1600,
      1000,
      "16 / 10",
      "50% 55%",
      "Overhead strip reflection test during pre-light day."
    ),
    posterImage: img("project-velvet-hour", "Night Transit poster still", 1600, 1000, "16 / 10"),
    gallery: [
      img("service-cinematography", "Camera rig and lens calibration on stage", 1400, 900, "16 / 10"),
      img("journal-lighting-rig", "Matte black camera body ready for crane mount", 1400, 875, "16 / 10"),
    ],
    credits: [
      { role: "Director", name: "Tomas Lindholm", teamSlug: "tomas-lindholm" },
      { role: "Director of Photography", name: "Marcus Chen", teamSlug: "marcus-chen" },
      { role: "Colorist", name: "Priya Nair", teamSlug: "priya-nair" },
    ],
    deliverables: [
      "90-second flagship launch film",
      "30-second and 15-second broadcast cutdowns",
      "Vertical 9:16 social framing masters",
      "Clean music-and-effects stems",
    ],
    caseStudySections: [
      {
        id: "direction",
        heading: "Visual Restraint",
        body: [
          "Every surface inside the stage was flagged to remove stray spill. That discipline let a single overhead light tube carve clear lines across dark paint.",
        ],
      },
      {
        id: "finishing",
        heading: "Sound & Color",
        body: [
          "Low-end room tone and measured mechanical foley replaced bombastic trailer hits, preserving a calm premium cadence across every cutdown.",
        ],
      },
    ],
    featured: true,
    relatedProjectIds: ["meridian-drift", "analog-signal", "glass-harbor"],
    seoTitle: "Night Transit | Commercial Film Case Study | Slatehouse",
    seoDescription: "Studio commercial film direction and lighting case study (demo project).",
    ogImage: "/assets/optimized/project-velvet-hour.webp",
    draftStatus: "published",
    publishedAt: "2026-02-01",
  },
  {
    id: "analog-signal",
    slug: "analog-signal",
    title: "Analog Signal",
    subtitle: "Vertical light bars and continuous single-take choreography.",
    summary:
      "Music video production pairing architectural stage lighting with unhurried Steadicam movement.",
    description:
      "Built for an independent electronic duo, Analog Signal treats the empty hall itself as an instrument. Cue-synced light bars punctuate the percussion while the camera drifts slowly down the center aisle.",
    categoryIds: ["music-video", "event"],
    clientLabel: "Demo Commission: Northline Records",
    year: 2025,
    productionDate: "2025-11-08",
    runtime: "04:12",
    format: "4K Spherical",
    location: "London",
    coverImage: img(
      "project-analog-signal",
      "Empty performance stage lit with vertical light bars and projection screen",
      1600,
      1000,
      "16 / 10",
      "50% 50%"
    ),
    posterImage: img("project-analog-signal", "Analog Signal poster frame", 1600, 1000, "16 / 10"),
    gallery: [
      img("project-static-choir", "Overhead venue light sweep rehearsal", 1600, 1000, "16 / 10"),
      img("service-sound-design", "Mixing console playback alignment", 1400, 900, "16 / 10"),
    ],
    credits: [
      { role: "Director", name: "Elena Vance", teamSlug: "elena-vance" },
      { role: "Cinematographer", name: "Marcus Chen", teamSlug: "marcus-chen" },
    ],
    deliverables: [
      "Full 4K master music video",
      "Live lighting cue sheet documentation",
      "Tour backdrop looping visual plates",
    ],
    caseStudySections: [
      {
        id: "stage",
        heading: "Choreographing Light & Camera",
        body: [
          "Rehearsing the DMX lighting cues alongside Steadicam marks allowed us to lock six complete takes before the midnight wrap.",
        ],
      },
    ],
    featured: true,
    relatedProjectIds: ["static-choir", "monochrome-session", "night-transit"],
    seoTitle: "Analog Signal | Music Video Case Study | Slatehouse",
    seoDescription: "Architectural stage lighting music video case study (demo project).",
    ogImage: "/assets/optimized/project-analog-signal.webp",
    draftStatus: "published",
    publishedAt: "2025-12-10",
  },
  {
    id: "glass-harbor",
    slug: "glass-harbor",
    title: "Glass Harbor",
    subtitle: "After-hours urban portraiture across rain-washed avenues.",
    summary:
      "Brand film weaving nocturnal city movement into an essay on modern architectural craft.",
    description:
      "Shot entirely after sunset with minimal crew footprint, Glass Harbor observes how glass facades and sodium streetlamps reshape commuter rhythm at the edge of evening.",
    categoryIds: ["brand-film", "commercial"],
    clientLabel: "Demo Commission: Kengo Spatial Works",
    year: 2025,
    productionDate: "2025-09-22",
    runtime: "03:30",
    format: "4K Anamorphic",
    location: "Tokyo",
    coverImage: img(
      "project-glass-harbor",
      "Pedestrians walking across a moody urban street at night",
      1600,
      1000,
      "16 / 10",
      "50% 55%"
    ),
    posterImage: img("project-glass-harbor", "Glass Harbor poster image", 1600, 1000, "16 / 10"),
    gallery: [
      img("office-tokyo", "Waterfront skyscraper skyline near location", 1400, 875, "16 / 10"),
    ],
    credits: [
      { role: "Director", name: "Tomas Lindholm", teamSlug: "tomas-lindholm" },
      { role: "Colorist", name: "Priya Nair", teamSlug: "priya-nair" },
    ],
    deliverables: [
      "3.5-minute flagship brand film",
      "Exhibition ambient loop (no dialogue)",
      "Color LUT archive for partner campaigns",
    ],
    caseStudySections: [
      {
        id: "night",
        heading: "Shooting With Available City Light",
        body: [
          "Fast vintage primes let the unit preserve shadow texture without heavy generator trucks, keeping the street scenes candid and unobtrusive.",
        ],
      },
    ],
    featured: true,
    relatedProjectIds: ["meridian-drift", "night-transit", "monochrome-session"],
    seoTitle: "Glass Harbor | Brand Film Case Study | Slatehouse",
    seoDescription: "Nocturnal urban brand film shot on location in Tokyo (demo project).",
    ogImage: "/assets/optimized/project-glass-harbor.webp",
    draftStatus: "published",
    publishedAt: "2025-10-18",
  },
  {
    id: "static-choir",
    slug: "static-choir",
    title: "Static Choir",
    subtitle: "Multi-camera documentation of an architectural sound installation.",
    summary:
      "Event coverage film capturing sweeping venue beams and live ensemble acoustics from three calibrated angles.",
    description:
      "Static Choir documents a two-night live performance inside a converted hall. Synchronized timecode across three locked cameras and a roving handheld rig kept editorial pacing faithful to the room.",
    categoryIds: ["event", "music-video"],
    clientLabel: "Demo Commission: Eastside Pavilion",
    year: 2025,
    productionDate: "2025-07-04",
    runtime: "06:45",
    format: "4K Multi-Cam",
    location: "London",
    coverImage: img(
      "project-static-choir",
      "Sweeping stage beams illuminating a dark concert venue",
      1600,
      1000,
      "16 / 10",
      "50% 45%"
    ),
    posterImage: img("project-static-choir", "Static Choir poster image", 1600, 1000, "16 / 10"),
    gallery: [
      img("bts-extra-1", "Audio fader console during live multitrack capture", 1400, 875, "16 / 10"),
    ],
    credits: [
      { role: "Producer", name: "Elena Vance", teamSlug: "elena-vance" },
      { role: "Director of Photography", name: "Marcus Chen", teamSlug: "marcus-chen" },
    ],
    deliverables: [
      "Full live session film",
      "60-second festival press recap",
      "Mastered multitrack audio delivery",
    ],
    caseStudySections: [
      {
        id: "capture",
        heading: "Three-Camera Coverage Without Intrusion",
        body: [
          "Balcony long lenses and discrete floor rigs preserved unobstructed sightlines for the live audience across both evenings.",
        ],
      },
    ],
    featured: false,
    relatedProjectIds: ["analog-signal", "monochrome-session"],
    seoTitle: "Static Choir | Event Film Case Study | Slatehouse",
    seoDescription: "Multi-camera live event film documentation (demo project).",
    ogImage: "/assets/optimized/project-static-choir.webp",
    draftStatus: "published",
    publishedAt: "2025-08-09",
  },
  {
    id: "monochrome-session",
    slug: "monochrome-session",
    title: "Monochrome Session",
    subtitle: "High-contrast black and white rehearsal portraits.",
    summary:
      "Documentary short capturing soundcheck stillness and overhead truss geometry in stark monochrome.",
    description:
      "Stripped of color, Monochrome Session turns attention to rhythm, posture, and light falloff. Graded in a dedicated theatrical pass to protect midtone grain.",
    categoryIds: ["documentary", "music-video"],
    clientLabel: "Demo Commission: Folio Audio Press",
    year: 2024,
    productionDate: "2024-11-12",
    runtime: "08:15",
    format: "4K Monochrome Grade",
    location: "Los Angeles",
    coverImage: img(
      "project-iron-kiln",
      "Monochrome stage geometry with dramatic overhead spotlights",
      1600,
      1000,
      "16 / 10",
      "50% 50%"
    ),
    posterImage: img("project-iron-kiln", "Monochrome Session poster frame", 1600, 1000, "16 / 10"),
    gallery: [
      img("bts-extra-2", "Audio desk finishing monitor check", 1400, 875, "16 / 10"),
    ],
    credits: [
      { role: "Lead Colorist", name: "Priya Nair", teamSlug: "priya-nair" },
      { role: "Director", name: "Tomas Lindholm", teamSlug: "tomas-lindholm" },
    ],
    deliverables: [
      "8-minute monochrome master",
      "Director commentary cut",
      "Press still sequence",
    ],
    caseStudySections: [
      {
        id: "monochrome",
        heading: "Tonal Discipline",
        body: [
          "By locking a custom monochrome print curve prior to principal photography, lighting ratios were metered directly on set for final contrast.",
        ],
      },
    ],
    featured: false,
    relatedProjectIds: ["meridian-drift", "analog-signal"],
    seoTitle: "Monochrome Session | Documentary Case Study | Slatehouse",
    seoDescription: "Black and white documentary rehearsal film case study (demo project).",
    ogImage: "/assets/optimized/project-iron-kiln.webp",
    draftStatus: "published",
    publishedAt: "2024-12-03",
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "elena-vance",
    slug: "elena-vance",
    name: "Elena Vance",
    role: "Founder & Executive Producer",
    department: "Production",
    shortBio: "Oversees multi-region commercial commissions, financing schedules, and creative partnerships.",
    bio: [
      "Elena founded Slatehouse (demo identity) to unite lean production logistics with thoughtful editorial pacing. She leads client alignment from early treatment through theatrical delivery.",
      "Her background spans documentary festival lines, architectural brand commissions, and international crew supervision across North America, Europe, and Japan.",
    ],
    expertise: ["Executive Production", "Budget Architecture", "International Line Producing", "Client Strategy"],
    portrait: img(
      "team-elena-vance",
      "Portrait of Elena Vance, Founder and Executive Producer",
      800,
      1000,
      "4 / 5",
      "50% 20%"
    ),
    location: "Los Angeles",
    email: "elena@slatehouse.example",
    socials: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Vimeo", href: "https://vimeo.com" },
    ],
    selectedProjectIds: ["meridian-drift", "analog-signal", "static-choir"],
    featured: true,
  },
  {
    id: "marcus-chen",
    slug: "marcus-chen",
    name: "Marcus Chen",
    role: "Director of Photography",
    department: "Camera & Lighting",
    shortBio: "Specializes in anamorphic low-key staging, natural dusk exteriors, and disciplined camera blocking.",
    bio: [
      "Marcus approaches every frame with practical light sources first, shaping contrast through negative fill and deliberate lens selection.",
      "Before joining Slatehouse, he shot documentary shorts and concert films across East Asia and Western Europe.",
    ],
    expertise: ["Anamorphic Cinematography", "Low-Key Lighting", "Steadicam Choreography", "Lens Testing"],
    portrait: img(
      "team-marcus-chen",
      "Portrait of Marcus Chen, Director of Photography",
      800,
      1000,
      "4 / 5",
      "50% 20%"
    ),
    location: "Los Angeles",
    email: "marcus@slatehouse.example",
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "Vimeo", href: "https://vimeo.com" },
    ],
    selectedProjectIds: ["meridian-drift", "night-transit", "analog-signal"],
    featured: true,
  },
  {
    id: "priya-nair",
    slug: "priya-nair",
    name: "Priya Nair",
    role: "Lead Colorist & Finishing Supervisor",
    department: "Post-Production",
    shortBio: "Designs film-emulation print pipelines, HDR delivery standards, and monochrome archival grades.",
    bio: [
      "Priya leads the finishing suites across London and Tokyo, ensuring every location day translates into a unified tonal palette.",
      "She works directly with directors of photography during pre-production to build custom show LUTs before cameras roll.",
    ],
    expertise: ["Color Grading", "ACES Pipelines", "HDR Mastering", "Show LUT Design"],
    portrait: img(
      "team-priya-nair",
      "Portrait of Priya Nair, Lead Colorist",
      800,
      1000,
      "4 / 5",
      "50% 18%"
    ),
    location: "London",
    email: "priya@slatehouse.example",
    socials: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Vimeo", href: "https://vimeo.com" },
    ],
    selectedProjectIds: ["meridian-drift", "glass-harbor", "monochrome-session"],
    featured: true,
  },
  {
    id: "tomas-lindholm",
    slug: "tomas-lindholm",
    name: "Tomas Lindholm",
    role: "Film Director",
    department: "Direction",
    shortBio: "Directs documentary essays and measured commercial campaigns anchored in architecture and sound.",
    bio: [
      "Tomas favors unhurried camera observation, crisp visual metaphors, and close collaboration with editors from day one.",
      "His commercial and nonfiction work balances human stillness with architectural framing.",
    ],
    expertise: ["Narrative Direction", "Documentary Essays", "Treatment Writing", "Editorial Supervision"],
    portrait: img(
      "team-tomas-lindholm",
      "Portrait of Tomas Lindholm, Film Director",
      800,
      1000,
      "4 / 5",
      "50% 20%"
    ),
    location: "Tokyo",
    email: "tomas@slatehouse.example",
    socials: [
      { label: "Vimeo", href: "https://vimeo.com" },
      { label: "Instagram", href: "https://instagram.com" },
    ],
    selectedProjectIds: ["meridian-drift", "night-transit", "glass-harbor"],
    featured: true,
  },
];

export const articleCategories: ArticleCategory[] = [
  {
    id: "production",
    slug: "production",
    name: "Production",
    description: "Scheduling, crew coordination, and disciplined set workflows.",
    coverImage: img("journal-production-board", "Camera tripod ready on set", 1400, 875, "16 / 10"),
  },
  {
    id: "cinematography",
    slug: "cinematography",
    name: "Cinematography",
    description: "Lighting ratios, optics, and practical staging decisions.",
    coverImage: img("journal-lighting-rig", "Cinema camera body prepared for shoot", 1400, 875, "16 / 10"),
  },
  {
    id: "color-grading",
    slug: "color-grading",
    name: "Color Grading",
    description: "Look development, monitor calibration, and finishing discipline.",
    coverImage: img("service-color-grading", "Color suite grading workstation", 1400, 900, "16 / 10"),
  },
  {
    id: "audio",
    slug: "audio",
    name: "Audio",
    description: "Location capture, boom technique, and theatrical stem mixing.",
    coverImage: img("journal-location-sound", "Studio microphone lit against dark background", 1400, 875, "16 / 10"),
  },
];

export const articles: Article[] = [
  {
    id: "preparing-production-schedule",
    slug: "preparing-a-professional-film-production-schedule",
    title: "Preparing a calm, realistic film production schedule",
    subtitle: "How realistic setup buffers protect cinematography quality on tight shoot days.",
    excerpt:
      "Most rushed frames originate on the call sheet, not on set. A practical guide to pacing company moves, pre-light windows, and sound checks.",
    body: [
      {
        type: "paragraph",
        text: "A well-built shooting schedule protects the mood of a set. When camera and lighting departments have honest setup windows, directors can listen to performances instead of watching the clock.",
      },
      {
        type: "heading",
        text: "Build around light direction, not just location convenience",
      },
      {
        type: "paragraph",
        text: "Group exterior sequences by sun azimuth whenever budgets permit. Moving gear twice often costs less than waiting ninety minutes for clouds or shadows to settle.",
      },
      {
        type: "quote",
        text: "Every extra fifteen minutes budgeted for pre-light pays back twice over during principal coverage.",
        attribution: "Slatehouse Production Handbook (Demo)",
      },
      {
        type: "list",
        items: [
          "Lock key lens swaps during lunch resets to protect afternoon momentum.",
          "Hold a dedicated five-minute window after each setup for clean room tone.",
          "Confirm data-wrangling checksums before breaking down camera batteries.",
        ],
      },
      {
        type: "image",
        image: img(
          "journal-production-board",
          "Camera locked on tripod during scheduled pre-light rehearsal",
          1400,
          875,
          "16 / 10",
          "50% 50%",
          "Pre-light blocking helps lock frame geometry before talent arrives."
        ),
      },
    ],
    categoryIds: ["production"],
    authorId: "elena-vance",
    publishedAt: "2026-03-12",
    updatedAt: "2026-03-15",
    coverImage: img(
      "journal-production-board",
      "Professional video camera on tripod during pre-light setup",
      1400,
      875,
      "16 / 10"
    ),
    coverAlt: "Professional video camera on tripod during pre-light setup",
    featured: true,
    readingTime: 6,
    relatedArticleIds: [
      "designing-lighting-small-crew",
      "choosing-color-palettes-storytelling",
    ],
    seoTitle: "Preparing a Film Production Schedule | Slatehouse Journal",
    seoDescription: "Practical workflow guidance for scheduling commercial and documentary shoots.",
    ogImage: "/assets/optimized/journal-production-board.webp",
    draftStatus: "published",
  },
  {
    id: "designing-lighting-small-crew",
    slug: "designing-lighting-for-a-small-production-crew",
    title: "Designing moody lighting with a compact crew",
    subtitle: "Prioritizing negative fill, single soft keys, and fast rig geometry.",
    excerpt:
      "You rarely need a dozen fixtures to build cinematic contrast. Here is how small crews shape depth with subtraction before adding lamps.",
    body: [
      {
        type: "paragraph",
        text: "When crew headcount stays lean, lighting speed depends on clear priorities. Start by turning off overhead room fixtures and defining what should stay dark.",
      },
      {
        type: "heading",
        text: "Control spill with negative fill first",
      },
      {
        type: "paragraph",
        text: "A single floppy frame placed on the shadow side gives a face immediate shape without pulling extra power or rigging additional stands.",
      },
      {
        type: "list",
        items: [
          "Keep one versatile diffused key fixture on a rolling stand.",
          "Match practical tungsten bulbs inside the frame to anchor warmth.",
          "Use haze sparingly so dark shadows stay crisp rather than milky.",
        ],
      },
    ],
    categoryIds: ["cinematography"],
    authorId: "marcus-chen",
    publishedAt: "2026-02-26",
    updatedAt: "2026-02-26",
    coverImage: img(
      "journal-lighting-rig",
      "Matte black cinema camera prepared for low-key shoot",
      1400,
      875,
      "16 / 10"
    ),
    coverAlt: "Matte black cinema camera prepared for low-key shoot",
    featured: true,
    readingTime: 5,
    relatedArticleIds: ["preparing-production-schedule", "capturing-reliable-location-audio"],
    seoTitle: "Designing Lighting for a Small Crew | Slatehouse Journal",
    seoDescription: "Techniques for shaping moody low-key cinema frames with minimal lighting equipment.",
    ogImage: "/assets/optimized/journal-lighting-rig.webp",
    draftStatus: "published",
  },
  {
    id: "choosing-color-palettes-storytelling",
    slug: "choosing-color-palettes-for-cinematic-storytelling",
    title: "Building restrained color palettes before grading begins",
    subtitle: "Why wardrobe, paint, and practical temperature do most of the heavy lifting.",
    excerpt:
      "Color grading refines relationships already captured on camera. Learn how pre-production palette rules reduce guesswork in the finishing suite.",
    body: [
      {
        type: "paragraph",
        text: "The most cohesive films limit their frame to two dominant tones and one quiet accent. When wardrobe and production design align early, the grading pass stays subtle and skin tones stay believable.",
      },
      {
        type: "heading",
        text: "Test your show LUT under real practical bulbs",
      },
      {
        type: "paragraph",
        text: "Shoot short calibration charts during tech scout whenever mixed daylight and tungsten lamps coexist. Small green-magenta shifts are much cleaner to correct optically before roll.",
      },
    ],
    categoryIds: ["color-grading"],
    authorId: "priya-nair",
    publishedAt: "2026-02-09",
    updatedAt: "2026-02-11",
    coverImage: img(
      "service-color-grading",
      "Color grading monitor inside dark finishing suite",
      1400,
      900,
      "16 / 10"
    ),
    coverAlt: "Color grading monitor inside dark finishing suite",
    featured: false,
    readingTime: 7,
    relatedArticleIds: ["organizing-documentary-editing-workflow", "preparing-production-schedule"],
    seoTitle: "Choosing Color Palettes for Storytelling | Slatehouse Journal",
    seoDescription: "Pre-production and grading workflow principles for restrained cinematic color.",
    ogImage: "/assets/optimized/service-color-grading.webp",
    draftStatus: "published",
  },
  {
    id: "capturing-reliable-location-audio",
    slug: "capturing-reliable-location-audio",
    title: "Capturing reliable location audio in unpredictable spaces",
    subtitle: "Simple habits that save dialogue scenes during sound post.",
    excerpt:
      "Viewers forgive soft focus far quicker than distracting hum. These practical steps keep boom and lavalier stems usable across noisy interiors.",
    body: [
      {
        type: "paragraph",
        text: "Clean sound makes an image feel twice as expensive. Before calling action, ask every department to pause for ten seconds so you can hear refrigeration cycles, HVAC hum, or exterior traffic.",
      },
      {
        type: "list",
        items: [
          "Always prioritize a well-placed overhead boom over hidden lavaliers when framing allows.",
          "Label wireless channels consistently on both recorder metadata and camera slate.",
          "Record thirty seconds of natural room tone inside every distinct room.",
        ],
      },
    ],
    categoryIds: ["audio"],
    authorId: "tomas-lindholm",
    publishedAt: "2026-01-24",
    updatedAt: "2026-01-24",
    coverImage: img(
      "journal-location-sound",
      "Condenser microphone illuminated in a dark recording room",
      1400,
      875,
      "16 / 10"
    ),
    coverAlt: "Condenser microphone illuminated in a dark recording room",
    featured: false,
    readingTime: 4,
    relatedArticleIds: ["designing-lighting-small-crew", "organizing-documentary-editing-workflow"],
    seoTitle: "Capturing Reliable Location Audio | Slatehouse Journal",
    seoDescription: "Practical field audio capture techniques for documentary and commercial sets.",
    ogImage: "/assets/optimized/journal-location-sound.webp",
    draftStatus: "published",
  },
  {
    id: "organizing-documentary-editing-workflow",
    slug: "organizing-a-documentary-editing-workflow",
    title: "Organizing a documentary editing workflow that scales",
    subtitle: "Bin discipline, transcript tagging, and calm assembly cuts.",
    excerpt:
      "Long shoot ratios quickly overwhelm timelines. A repeatable folder structure helps editors find honest emotional beats fast.",
    body: [
      {
        type: "paragraph",
        text: "Every documentary edit begins with ingestion hygiene. Consistent reel names and checksum reports protect footage and keep turnovers to color and sound painless.",
      },
      {
        type: "heading",
        text: "Cut radio edits before polishing visuals",
      },
      {
        type: "paragraph",
        text: "Assemble the story spine purely with voice and ambience first. Once the emotional arc holds up with the screen turned off, picture choices become immediate and purposeful.",
      },
    ],
    categoryIds: ["production", "color-grading"],
    authorId: "priya-nair",
    publishedAt: "2026-01-05",
    updatedAt: "2026-01-05",
    coverImage: img(
      "service-post-production",
      "Dark offline editing room desk configured for documentary assembly",
      1400,
      900,
      "16 / 10"
    ),
    coverAlt: "Dark offline editing room desk configured for documentary assembly",
    featured: false,
    readingTime: 6,
    relatedArticleIds: ["choosing-color-palettes-storytelling", "capturing-reliable-location-audio"],
    seoTitle: "Organizing a Documentary Editing Workflow | Slatehouse Journal",
    seoDescription: "Structured media management and assembly edit strategies for nonfiction films.",
    ogImage: "/assets/optimized/service-post-production.webp",
    draftStatus: "published",
  },
  {
    id: "building-efficient-production-studio",
    slug: "building-an-efficient-production-studio",
    title: "Designing a quiet, efficient independent production studio",
    subtitle: "Acoustic zoning, power staging, and modular grip storage.",
    excerpt:
      "Practical room-planning notes for small teams moving from mobile kits into a dedicated studio floor and finishing suite.",
    body: [
      {
        type: "paragraph",
        text: "A great small studio prioritizes silence and fast turnaround over decorative lounges. Separate heavy rolling gear lanes from editing bays with solid acoustic doors.",
      },
      {
        type: "list",
        items: [
          "Paint grading walls matte neutral gray to avoid eye bias.",
          "Standardize wall outlet circuits for lighting dimmers and camera prep benches.",
          "Label flight cases by shoot role rather than purchase date.",
        ],
      },
    ],
    categoryIds: ["production", "cinematography"],
    authorId: "elena-vance",
    publishedAt: "2025-12-14",
    updatedAt: "2025-12-14",
    coverImage: img(
      "office-los-angeles",
      "Minimalist concrete studio facade with clean shadow lines",
      1400,
      875,
      "16 / 10"
    ),
    coverAlt: "Minimalist concrete studio facade with clean shadow lines",
    featured: false,
    readingTime: 5,
    relatedArticleIds: ["preparing-production-schedule", "designing-lighting-small-crew"],
    seoTitle: "Building an Efficient Production Studio | Slatehouse Journal",
    seoDescription: "Space planning insights for independent film production and finishing studios.",
    ogImage: "/assets/optimized/office-los-angeles.webp",
    draftStatus: "published",
  },
];

export const sharedFaqs: FAQItem[] = [
  {
    id: "faq-types",
    question: "What types of productions do you handle?",
    answer:
      "We manage commercial launch films, observational documentaries, music videos, architectural brand films, live multi-camera events, and standalone post-production finishing.",
    category: "general",
  },
  {
    id: "faq-timing",
    question: "How early should a project be scheduled?",
    answer:
      "For single-day commercial or editorial shoots, three to five weeks allows clean treatment alignment, casting, and tech scouts. Multi-location documentary work typically starts six to ten weeks ahead.",
    category: "production",
  },
  {
    id: "faq-workflow",
    question: "Can you manage the entire workflow from script to master?",
    answer:
      "Yes. Our in-house producers oversee creative development, budgets, permits, principal photography, offline editorial, color grading, sound design, and final broadcast or web delivery.",
    category: "production",
  },
  {
    id: "faq-post",
    question: "Do you accept post-production and color-grading-only briefs?",
    answer:
      "Yes. Our finishing rooms regularly conform footage shot by external crews, providing editorial pacing, custom look development, HDR/SDR color passes, and stereo or surround mixes.",
    category: "production",
  },
  {
    id: "faq-estimates",
    question: "How are project estimates structured?",
    answer:
      "Estimates break out pre-production, shoot-day crew and gear, locations, travel, and finishing separately so teams can adjust scope clearly without hidden packaging.",
    category: "contact",
  },
  {
    id: "faq-direction",
    question: "Can clients bring their own script or creative direction?",
    answer:
      "Certainly. We regularly partner with in-house brand studios and independent agencies as an execution production company, contributing directorial polish where requested.",
    category: "general",
  },
];

export const services: Service[] = [
  {
    id: "commercial-production",
    slug: "commercial-production",
    name: "Commercial Production",
    summary: "End-to-end launch films, product studies, and campaign cutdowns built for sharp recall.",
    longDescription: [
      "From crisp script treatments to multi-aspect master delivery, our commercial production unit aligns visual craft directly with launch calendars.",
      "Every stage lighting decision, lens choice, and editorial cut serves clarity, tone, and lasting brand distinction.",
    ],
    audience: ["Consumer design brands", "Automotive & industrial studios", "Creative agencies"],
    coverImage: img(
      "service-cinematography",
      "Cinema camera rig with field monitor and prime lens kit",
      1400,
      900,
      "16 / 10"
    ),
    deliverables: [
      "Hero launch film (60s to 120s)",
      "Broadcast & paid cutdowns (30s, 15s, 6s)",
      "Aspect-ratio masters (16:9, 4:5, 9:16)",
      "Clean stills and behind-the-scenes selects",
    ],
    process: [
      { step: "01", title: "Treatment & Alignment", description: "Visual references, pacing deck, and transparent line-item budget." },
      { step: "02", title: "Pre-Production", description: "Casting, location scouting, stage pre-light, and shot listing." },
      { step: "03", title: "Principal Photography", description: "Disciplined shoot days with calibrated on-set look preview." },
      { step: "04", title: "Finishing & Delivery", description: "Offline cut, color grade, sound mix, and format mastering." },
    ],
    relatedProjectIds: ["night-transit", "glass-harbor"],
    relatedServiceIds: ["documentary-filmmaking", "color-grading"],
    faqs: sharedFaqs.slice(0, 3),
    featured: true,
    seoTitle: "Commercial Production | Services | Slatehouse",
    seoDescription: "Full-service commercial film production from treatment through final masters.",
  },
  {
    id: "documentary-filmmaking",
    slug: "documentary-filmmaking",
    name: "Documentary Filmmaking",
    summary: "Observational nonfiction stories filmed with lean crews and patient editorial craft.",
    longDescription: [
      "Documentary filmmaking thrives on trust and unobtrusive camera presence. We deploy agile units built to capture authentic human rhythm without forcing scripted energy.",
      "Every interview, location bed, and archive photograph is organized carefully so the edit moves with clarity.",
    ],
    audience: ["Cultural institutions", "Founders & craftmakers", "Editorial publications"],
    coverImage: img(
      "project-meridian",
      "Twilight coastal frame representing observational documentary work",
      1600,
      1000,
      "16 / 10"
    ),
    deliverables: [
      "Short or feature documentary master",
      "Festival screener and caption sidecar files",
      "Archival transcript and select reel",
    ],
    process: [
      { step: "01", title: "Research & Access", description: "Pre-interviews, visual scouting, and consent documentation." },
      { step: "02", title: "Field Capture", description: "Compact crew filming naturally over scheduled story arcs." },
      { step: "03", title: "Story Assembly", description: "Transcript-led radio edit and rough narrative structure." },
      { step: "04", title: "Theatrical Finish", description: "Detailed mix, restrained color pass, and subtitle QA." },
    ],
    relatedProjectIds: ["meridian-drift", "monochrome-session"],
    relatedServiceIds: ["post-production", "sound-design"],
    faqs: sharedFaqs.slice(1, 4),
    featured: true,
    seoTitle: "Documentary Filmmaking | Services | Slatehouse",
    seoDescription: "Observational documentary production and nonfiction storytelling services.",
  },
  {
    id: "color-grading",
    slug: "color-grading",
    name: "Color Grading",
    summary: "Unified look development, skin-tone accuracy, and calibrated HDR or monochrome finishing.",
    longDescription: [
      "Our grading suites pair reference OLED monitoring with disciplined ACES color management so digital and film stocks meet seamlessly.",
      "We partner from pre-production camera tests through final theatrical and web deliverables.",
    ],
    audience: ["Directors of photography", "Post houses", "Independent filmmakers"],
    coverImage: img(
      "service-color-grading",
      "Color grading workstation with reference display",
      1400,
      900,
      "16 / 10"
    ),
    deliverables: [
      "Custom show LUTs for on-set monitoring",
      "Primary and secondary scene-by-scene grade",
      "Rec.709, P3-D65, and HDR delivery masters",
    ],
    process: [
      { step: "01", title: "Look Reference", description: "Align photographic mood and contrast targets with the DP." },
      { step: "02", title: "Conform & Balance", description: "Shot matching and exposure continuity across cuts." },
      { step: "03", title: "Supervised Review", description: "Frame-accurate client sessions inside calibrated room." },
      { step: "04", title: "QC & Export", description: "Broadcast loudness, gamut checks, and clean archival." },
    ],
    relatedProjectIds: ["monochrome-session", "glass-harbor"],
    relatedServiceIds: ["post-production", "commercial-production"],
    faqs: sharedFaqs.slice(2, 5),
    featured: true,
    seoTitle: "Color Grading | Services | Slatehouse",
    seoDescription: "Cinema color grading, look development, and HDR mastering services.",
  },
  {
    id: "sound-design",
    slug: "sound-design",
    name: "Sound Design",
    summary: "Dialogue cleanup, foley atmosphere, and theatrical stereo or 5.1 mixing.",
    longDescription: [
      "Half of a film's weight arrives through the speakers. Our sound rooms craft natural room perspective, crisp voice clarity, and subtle atmospheric beds that anchor picture cuts.",
    ],
    audience: ["Agencies", "Independent directors", "Live event producers"],
    coverImage: img(
      "service-sound-design",
      "Illuminated audio mixing console inside sound studio",
      1400,
      900,
      "16 / 10"
    ),
    deliverables: [
      "Dialogue edit and noise restoration",
      "Original foley and atmospheric layering",
      "Stereo web and 5.1 surround broadcast mixes",
      "Separated M&E stems for localization",
    ],
    process: [
      { step: "01", title: "Spotting Session", description: "Define sonic restraint, silence, and dynamic peaks." },
      { step: "02", title: "Editorial & Foley", description: "Clean dialogue and build room-accurate textures." },
      { step: "03", title: "Final Mix", description: "Loudness-compliant balance across playback systems." },
    ],
    relatedProjectIds: ["static-choir", "meridian-drift"],
    relatedServiceIds: ["post-production", "documentary-filmmaking"],
    faqs: sharedFaqs.slice(3, 6),
    featured: true,
    seoTitle: "Sound Design | Services | Slatehouse",
    seoDescription: "Dialogue editing, sound design, and theatrical mixing for film.",
  },
  {
    id: "post-production",
    slug: "post-production",
    name: "Post-Production",
    summary: "Offline editorial, online conform, minimal motion titles, and technical QC delivery.",
    longDescription: [
      "Structured proxy ingestion, frame-accurate editorial cuts, and disciplined finishing ensure campaigns reach screens on schedule without compromised craft.",
    ],
    audience: ["Brands with raw footage", "Production partners", "Agency teams"],
    coverImage: img(
      "service-post-production",
      "Minimalist dark editing bay prepared for film conform",
      1400,
      900,
      "16 / 10"
    ),
    deliverables: [
      "Offline assembly through picture lock",
      "Online conform and clean title design",
      "Subtitles, captions, and archive package",
    ],
    process: [
      { step: "01", title: "Ingest & Proxies", description: "Checksum verification and organized project bins." },
      { step: "02", title: "Editorial Cuts", description: "Iterative pacing reviews toward picture lock." },
      { step: "03", title: "Conform & Master", description: "Integrate final color, mix, and delivery specs." },
    ],
    relatedProjectIds: ["meridian-drift", "analog-signal"],
    relatedServiceIds: ["color-grading", "sound-design"],
    faqs: sharedFaqs.slice(0, 3),
    featured: false,
    seoTitle: "Post-Production | Services | Slatehouse",
    seoDescription: "Offline editing, online conform, and finishing post-production services.",
  },
];

export const offices: OfficeLocation[] = [
  {
    id: "los-angeles",
    city: "Los Angeles",
    country: "United States",
    officeName: "Arts District Stage (Demo)",
    physicalAddress: "742 Traction Avenue, Unit 4B, Los Angeles, CA 90013 (Demo address)",
    description:
      "Primary soundstage prep bay, camera checkout bench, and production office for North American commercial shoots.",
    image: img(
      "office-los-angeles",
      "Minimalist architectural building facade in Los Angeles",
      1400,
      875,
      "16 / 10"
    ),
    email: "la@slatehouse.example",
    phone: "+1 (310) 555-0194",
    openingHours: "Mon to Fri, 09:00 to 18:00 PT",
    mapLink: "https://maps.google.com/?q=Arts+District+Los+Angeles",
    isDemoLocation: true,
  },
  {
    id: "london",
    city: "London",
    country: "United Kingdom",
    officeName: "Shoreditch Screening Room (Demo)",
    physicalAddress: "18 Redchurch Lane, London E2 7DD (Demo address)",
    description:
      "Editorial suites, private screening room, and European line-production hub for documentary and brand work.",
    image: img(
      "office-london",
      "Private screening room with rows of cinema seating",
      1400,
      875,
      "16 / 10"
    ),
    email: "london@slatehouse.example",
    phone: "+44 20 7946 0182",
    openingHours: "Mon to Fri, 09:30 to 18:30 GMT",
    mapLink: "https://maps.google.com/?q=Shoreditch+London",
    isDemoLocation: true,
  },
  {
    id: "tokyo",
    city: "Tokyo",
    country: "Japan",
    officeName: "Aoyama Finishing Suite (Demo)",
    physicalAddress: "3-14-8 Minami-Aoyama, Minato-ku, Tokyo (Demo address)",
    description:
      "Intimate color grading room and Asia-Pacific client production desk near central transit lines.",
    image: img(
      "office-tokyo",
      "Modern skyscrapers overlooking Tokyo waterfront district",
      1400,
      875,
      "16 / 10"
    ),
    email: "tokyo@slatehouse.example",
    phone: "+81 3 5555 0147",
    openingHours: "Mon to Fri, 10:00 to 19:00 JST",
    mapLink: "https://maps.google.com/?q=Minami-Aoyama+Tokyo",
    isDemoLocation: true,
  },
];

export const careerRoles: CareerRole[] = [
  {
    id: "creative-director",
    slug: "creative-director",
    title: "Creative Director (Demo Role)",
    department: "Direction",
    location: "Los Angeles or Hybrid",
    employmentType: "Full-time",
    workArrangement: "Hybrid",
    experience: "6+ years",
    summary:
      "Lead visual treatments, director pitches, and campaign identity across commercial and documentary commissions.",
    responsibilities: [
      "Shape written and visual treatments alongside executive producers.",
      "Mentor freelance directors, cinematographers, and designers during prep.",
      "Guide picture lock and finishing critiques with calm precision.",
    ],
    requiredQualifications: [
      "Portfolio demonstrating short-form film direction or creative supervision.",
      "Strong written clarity when presenting visual concepts to clients.",
      "Comfort balancing ambitious framing with realistic shoot schedules.",
    ],
    preferredQualifications: [
      "Experience directing documentary or architectural campaigns.",
      "Working fluency in color pipelines and theatrical sound language.",
    ],
    tools: ["Keynote / Figma", "Frame.io", "DaVinci Resolve (familiarity)", "Milanote"],
    compensationNote: "Demo listing only: no active hiring or compensation commitment.",
    isDemoListing: true,
    relatedRoleIds: ["senior-editor", "production-coordinator"],
    publishedAt: "2026-03-01",
  },
  {
    id: "senior-editor",
    slug: "senior-editor",
    title: "Senior Film Editor (Demo Role)",
    department: "Post-Production",
    location: "London",
    employmentType: "Full-time",
    workArrangement: "On-site / Hybrid",
    experience: "5+ years",
    summary:
      "Assemble commercial campaigns, observational documentaries, and music videos from dailies through picture lock.",
    responsibilities: [
      "Organize ingested rushes, selects reels, and radio edits.",
      "Collaborate directly with directors during supervised review sessions.",
      "Prepare clean XML/AAF turnovers for color and sound teams.",
    ],
    requiredQualifications: [
      "Strong rhythmic pacing across documentary and commercial formats.",
      "Deep proficiency in Premiere Pro or Avid Media Composer.",
      "Reliable media management and turnover discipline.",
    ],
    preferredQualifications: [
      "Familiarity with DaVinci Resolve conform workflows.",
      "Basic sound design instincts for temp mixes.",
    ],
    tools: ["Premiere Pro", "Avid Media Composer", "DaVinci Resolve", "Frame.io"],
    compensationNote: "Demo listing only: no active hiring or compensation commitment.",
    isDemoListing: true,
    relatedRoleIds: ["creative-director", "production-coordinator"],
    publishedAt: "2026-02-20",
  },
  {
    id: "production-coordinator",
    slug: "production-coordinator",
    title: "Production Coordinator (Demo Role)",
    department: "Production",
    location: "Tokyo or Remote",
    employmentType: "Contract",
    workArrangement: "Hybrid",
    experience: "2+ years",
    summary:
      "Coordinate call sheets, travel logistics, crew paperwork, and gear rental manifests across multi-day shoots.",
    responsibilities: [
      "Maintain accurate production schedules and vendor PO logs.",
      "Support location permits, insurance certificates, and talent releases.",
      "Assist line producers with wrap books and final cost actuals.",
    ],
    requiredQualifications: [
      "Clear written communication across departments and time zones.",
      "Experience tracking film or commercial shoot logistics.",
      "Calm problem solving when weather or schedules shift.",
    ],
    preferredQualifications: [
      "Bilingual communication in English and Japanese.",
      "Experience coordinating international carnet shipments.",
    ],
    tools: ["Spreadsheets", "Movie Magic Budgeting (plus)", "Notion / Linear"],
    compensationNote: "Demo listing only: no active hiring or compensation commitment.",
    isDemoListing: true,
    relatedRoleIds: ["creative-director", "senior-editor"],
    publishedAt: "2026-02-04",
  },
];

export const partners: PartnerItem[] = [
  { id: "p1", name: "Halcyon Mobility", sector: "Demo Partner", isDemo: true },
  { id: "p2", name: "Harbor Archive", sector: "Demo Partner", isDemo: true },
  { id: "p3", name: "Northline Records", sector: "Demo Partner", isDemo: true },
  { id: "p4", name: "Kengo Spatial", sector: "Demo Partner", isDemo: true },
  { id: "p5", name: "Eastside Pavilion", sector: "Demo Partner", isDemo: true },
  { id: "p6", name: "Folio Audio Press", sector: "Demo Partner", isDemo: true },
];

export const testimonials: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Sample quote for layout demonstration: Slatehouse brought rare stillness to our launch film and delivered every cutdown ahead of the screening lock.",
    authorName: "Claire Sato (Demo)",
    role: "Brand Director",
    organization: "Halcyon Mobility (Fictional)",
    projectId: "night-transit",
    isDemo: true,
  },
  {
    id: "t2",
    quote:
      "Sample quote for layout demonstration: From pre-light testing to the final surround mix, the crew kept communication transparent and calm.",
    authorName: "David Okafor (Demo)",
    role: "Curator",
    organization: "Harbor Archive Collective (Fictional)",
    projectId: "meridian-drift",
    isDemo: true,
  },
];

export const btsGallery: GalleryFrame[] = [
  {
    id: "bts-1",
    image: img("hero-studio-set", "Crew preparing camera dolly on soundstage", 1600, 900, "16 / 10"),
    caption: "Unit A dolly rehearsal during pre-light morning.",
    location: "Los Angeles",
    tag: "On Set",
  },
  {
    id: "bts-2",
    image: img("bts-extra-1", "Illuminated audio faders during final mix", 1400, 875, "16 / 10"),
    caption: "Theatrical stem balance inside Mix Room B.",
    location: "London",
    tag: "Sound",
  },
  {
    id: "bts-3",
    image: img("journal-production-board", "Camera locked on tripod", 1400, 875, "16 / 10"),
    caption: "Blocking test prior to first interview setup.",
    location: "Tokyo",
    tag: "Prep",
  },
  {
    id: "bts-4",
    image: img("bts-extra-2", "Audio mixer desk and monitoring setup", 1400, 875, "16 / 10"),
    caption: "Portable kit check before coastal departure.",
    location: "North Coast",
    tag: "Field",
  },
  {
    id: "bts-5",
    image: img("service-cinematography", "Camera monitor and lens assembly", 1400, 900, "16 / 10"),
    caption: "Focus pull check on wide anamorphic prime.",
    location: "Los Angeles",
    tag: "Optics",
  },
];

export const changelogEntries = [
  {
    version: "1.0.0",
    date: "2026-12-22",
    summary: "Initial independent Slatehouse production architecture.",
    notes: [
      "Semantic design token system with obsidian-charcoal canvas and brushed brass accent.",
      "Three homepage variants, three portfolio layouts, and three journal layouts.",
      "Dynamic case study, service, team, career, article, and category archive routes.",
      "Accessible custom select listbox, FAQ accordion, office carousel, and showreel modal.",
      "Development-mode API handlers for project inquiries, newsletter dispatch, and careers.",
    ],
  },
  {
    version: "0.9.0",
    date: "2026-12-22",
    summary: "Media optimization and validation tooling.",
    notes: [
      "Automated Unsplash free-license asset fetch, SHA-256 deduplication, and Sharp WebP optimization.",
      "Local preview reel assembly pipeline using FFmpeg with WebVTT captions.",
    ],
  },
];
