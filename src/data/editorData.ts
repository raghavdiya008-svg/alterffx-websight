import { Project, Testimonial, ClientLogo } from "../types/editor"

export const CLIENT_ROSTER: ClientLogo[] = [
  { name: "Commercial & 3D Motion", division: "Product Animations & Camera Passes", projectCount: 6 },
  { name: "YouTube Long Form", division: "Retention Storytelling & Faceless Cuts", projectCount: 18 },
  { name: "Kinetic Typography", division: "Custom Titles & Motion Sequences", projectCount: 12 },
  { name: "Shorts & Viral Reels", division: "High-Retention 9:16 Vertical Cutdowns", projectCount: 24 },
  { name: "Gaming Montages", division: "1-Frame Beat Snapping & Speed Ramps", projectCount: 14 },
  { name: "Color & Sound Mix", division: "ACEScc Commercial Grade & Foley", projectCount: 16 }
]

export const PROJECTS: Project[] = [
  {
    id: "proj-monster",
    title: "Monster Energy Commercial",
    client: "Commercials",
    category: "Commercial",
    year: "2026",
    youtubeId: "EPU8ivyiWHI",
    videoSrc: "/videos/monster-reel.mp4",
    aspectRatio: "16:9",
    duration: "00:14",
    resolution: "1080p",
    fps: "30 fps",
    director: "Alter",
    soundDesigner: "Synced SFX & Music",
    views: "Commercial Edit",
    turnaroundDays: 2,
    description: "3D product animation with clean pacing and synced sound effects.",
    keyAccomplishment: "3D product motion and beat-synced sound design.",
    tags: ["Commercial", "3D Motion", "Sound Design"],
    stillImage: "/thumbnails/commercials.webp",
    logGradeImage: "/thumbnails/commercials.webp",
    finishedGradeImage: "/thumbnails/commercials.webp",
    edlCutsCount: 32,
    timelineStems: {
      dialogue: false,
      foley: true,
      music: true
    }
  },
  {
    id: "proj-02",
    title: "Faceless & B-Roll Edit",
    client: "Faceless",
    category: "Faceless",
    year: "2026",
    youtubeId: "YMerm49il-0",
    videoSrc: "/videos/longform-master.mp4",
    aspectRatio: "16:9",
    duration: "00:25",
    resolution: "1080p",
    fps: "60 fps",
    director: "Alter",
    soundDesigner: "SFX & Background Audio",
    views: "Faceless Edit",
    turnaroundDays: 3,
    description: "Talking-head and B-roll edit with clean pacing and subtle motion.",
    keyAccomplishment: "Smooth pacing with matching B-roll and clean cuts.",
    tags: ["Faceless", "Talking Head", "B-Roll"],
    stillImage: "/thumbnails/faceless.webp",
    logGradeImage: "/thumbnails/faceless.webp",
    finishedGradeImage: "/thumbnails/faceless.webp",
    edlCutsCount: 48,
    timelineStems: {
      dialogue: true,
      foley: true,
      music: true
    }
  },
  {
    id: "proj-03",
    title: "Podcast Short-Form Clip",
    client: "Podcast",
    category: "Podcast",
    year: "2026",
    youtubeId: "yOTL5Le2tN0",
    videoSrc: "/videos/podcast-flow.mp4",
    aspectRatio: "16:9",
    duration: "00:26",
    resolution: "1080p",
    fps: "30 fps",
    director: "Alter",
    views: "Podcast Clip",
    turnaroundDays: 1,
    description: "Animated captions, clean punch-ins, and clear audio pacing for podcast clips.",
    keyAccomplishment: "Kinetic captions with punch-ins and balanced audio.",
    tags: ["Podcast", "Captions", "Talking Head"],
    stillImage: "/thumbnails/podcast.webp",
    logGradeImage: "/thumbnails/podcast.webp",
    finishedGradeImage: "/thumbnails/podcast.webp",
    edlCutsCount: 38,
    timelineStems: {
      dialogue: true,
      foley: true,
      music: true
    }
  },
  {
    id: "proj-04",
    title: "Gaming Intro & Highlights",
    client: "Gaming",
    category: "Gaming",
    year: "2026",
    videoSrc: "/videos/gaming-intro.mp4",
    aspectRatio: "16:9",
    duration: "00:35",
    resolution: "1080p",
    fps: "60 fps",
    director: "Alter",
    views: "Gaming Edit",
    turnaroundDays: 2,
    description: "Fast-paced gaming intro with facecam framing, overlays, and sound effects.",
    keyAccomplishment: "Clean gaming pacing with overlays and sound effects.",
    tags: ["Gaming", "Highlights", "Sound Design"],
    stillImage: "/thumbnails/gaming.webp",
    logGradeImage: "/thumbnails/gaming.webp",
    finishedGradeImage: "/thumbnails/gaming.webp",
    edlCutsCount: 54,
    timelineStems: {
      dialogue: true,
      foley: true,
      music: true
    }
  },
  {
    id: "proj-05",
    title: "Kinetic Typography Edit",
    client: "Motion FX",
    category: "Motion FX",
    year: "2026",
    youtubeId: "QKV2bXGymnE",
    videoSrc: "/videos/motion-titles.mp4",
    aspectRatio: "1:1",
    duration: "00:13",
    resolution: "720p",
    fps: "60 fps",
    director: "Alter",
    views: "Motion FX",
    turnaroundDays: 2,
    description: "Custom animated text, paper textures, and smooth transitions in After Effects.",
    keyAccomplishment: "Custom text animation and beat-matched transitions.",
    tags: ["Motion FX", "Typography", "Short Form"],
    stillImage: "/thumbnails/motion-fx.webp",
    logGradeImage: "/thumbnails/motion-fx.webp",
    finishedGradeImage: "/thumbnails/motion-fx.webp",
    edlCutsCount: 28,
    timelineStems: {
      dialogue: false,
      foley: true,
      music: true
    }
  },
  {
    id: "proj-06",
    title: "Stream Reaction Edit",
    client: "Reaction",
    category: "Reaction",
    year: "2026",
    videoSrc: "/videos/reaction-edit.mp4",
    aspectRatio: "16:9",
    duration: "00:33",
    resolution: "1080p",
    fps: "60 fps",
    director: "Alter",
    views: "Reaction Edit",
    turnaroundDays: 2,
    description: "Paced reaction edit with clean zooms, cutouts, and timed audio cues.",
    keyAccomplishment: "Tight cuts with clean zoom-ins and on-screen graphics.",
    tags: ["Reaction", "Short Form", "Pacing"],
    stillImage: "/thumbnails/reaction.webp",
    logGradeImage: "/thumbnails/reaction.webp",
    finishedGradeImage: "/thumbnails/reaction.webp",
    edlCutsCount: 46,
    timelineStems: {
      dialogue: true,
      foley: true,
      music: true
    }
  }
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-01",
    quote: "Final master render approved and transferred to drive. Clean After Effects comp, smooth 3D tracking, and audio mix hit right on mark.",
    author: "Marcus K.",
    role: "Commercial Director",
    company: "Studio Motion Lab",
    project: "Monster 3D Velocity Cut",
    year: "2026",
    screenshotUrl: "https://alterffx.carrd.co/assets/images/gallery02/81cdf72d.jpg?v=4342f943",
    platform: "Discord DM"
  },
  {
    id: "test-02",
    quote: "Received the export file on Telegram. Clean velocity curves and audio stems, pacing on the cuts was dialed in without needing re-edits.",
    author: "Alex Rivera",
    role: "Lead Creator (400K Subs)",
    company: "Origins Channel",
    project: "12-Minute Document Master",
    year: "2026",
    screenshotUrl: "https://alterffx.carrd.co/assets/images/gallery02/e05f9bc8.jpg?v=4342f943",
    platform: "Telegram DM"
  },
  {
    id: "test-03",
    quote: "Typography and kinetic hooks synced right with voiceover pacing. Clean delivery on the project files.",
    author: "Daniel Vance",
    role: "Agency Founder",
    company: "Vance Media",
    project: "Kinetic Shorts Campaign",
    year: "2026",
    screenshotUrl: "https://alterffx.carrd.co/assets/images/gallery02/90506993.jpg?v=4342f943",
    platform: "Discord DM"
  },
  {
    id: "test-04",
    quote: "Stems and sound effects matched the motion curves accurately. Smooth turnaround on the cutdown.",
    author: "Kev_Edits",
    role: "Executive Podcast Producer",
    company: "The Wave Podcast",
    project: "Dialogue Flow & Multi-Cam Cut",
    year: "2026",
    screenshotUrl: "https://alterffx.carrd.co/assets/images/gallery02/6f89d8ab.jpg?v=4342f943",
    platform: "Telegram DM"
  }
]

export const EDITORIAL_PILLARS = [
  {
    number: "01",
    title: "Concept & Narrative Pacing",
    tagline: "Every cut directs emotion, retention, and flow.",
    description: "Every cut is placed with intention. By eliminating unnecessary filler and introducing psychological re-hooks, audiences stay locked from the first second to the final frame.",
    metricLabel: "Average Retention Boost",
    metricValue: "+42.5%"
  },
  {
    number: "02",
    title: "After Effects 24 Motion & 3D",
    tagline: "Commercial-grade motion graphics and 3D camera compositing.",
    description: "Dynamic product animations, spatial camera moves, velocity curves, and procedural particle systems designed natively in After Effects 24 with high-frequency rendering.",
    metricLabel: "Engine Standards",
    metricValue: "60.00 FPS UHD"
  },
  {
    number: "03",
    title: "Kinetic Typography & Expression Rigging",
    tagline: "Words that move with rhythm, punch, and visual hierarchy.",
    description: "Custom kinetic typography built with mathematical expression design, elastic overshoot easing, and editorial typographic contrast that enhances every verbal cue.",
    metricLabel: "Typographic Polish",
    metricValue: "100% Bespoke"
  },
  {
    number: "04",
    title: "Tactile Sound Design & Impact Stems",
    tagline: "50% of visual impact comes from surgical audio pacing.",
    description: "Sub-bass hits, custom swooshes, risers, mechanical textures, and micro-foley timed to every camera move and cut for maximum sensory immersion.",
    metricLabel: "Audio Integration",
    metricValue: "Multi-Stem Foley"
  }
]
