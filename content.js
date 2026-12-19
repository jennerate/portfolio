/*
  Site content: edit this file to change projects, text and images.

  To swap an image or video:
    1. Put the new file in assets/work/ (16:9, ideally 1920x1080; JPG, PNG, WebP or MP4).
    2. Change its `src` below to the new file name.
    3. Set `type` to 'video' for MP4s and 'image' for everything else.

  `alt` describes the visual for screen readers.
  `file` and `caption` are what Play (the retro desktop) shows for it.
  `redacted: true` blurs that visual behind the Unredact password.
    The site is public, so a redacted file can still be downloaded by anyone.
    Only put a pre-blurred version in the repo, never the real screen.
*/
window.SITE = {
  email: 'hey@jennygechen.com',
  linkedin: 'https://www.linkedin.com/in/jennygechen/',
  password: 'unravel',

  projects: [
    {
      name: 'Scam prevention',
      title: 'Designing a helpful no',
      blurb: "In 2024, Singaporeans lost a record S$1.1 billion to scams, and new regulation required every advertiser to verify their identity, a step many legitimate businesses would struggle with. As lead designer, I shipped an agentic experience that turned dead-end rejections into a helpful no: plain-language guidance on what went wrong and how to fix it, localized across languages and document types. In 2025, Singapore saw its first decline in scams in eight years.",
      year: '2026', date: 'November 2026', surface: 'Meta AI business assistant',
      playDesc: 'Advertiser verification built into the Meta AI business assistant, across Meta Business Suite, Ads Manager and meta.ai. The agent recommends documents businesses actually have and answers follow-up questions inline.',
      media: [
        { src: 'assets/work/meta-ai-verification.mp4', type: 'video', alt: 'Getting verified to run ads in Singapore with Meta AI', file: 'Meta AI verification.mov', caption: 'Getting verified in Singapore with Meta AI' },
        { src: 'assets/work/meta-ai-02.mp4', type: 'video', alt: 'Animated Meta AI, Safari and Photos app icons', file: 'App icons.mov', caption: 'Available across Meta AI, Safari and Photos' },
        { src: 'assets/work/meta-ai-03-redacted.jpg', type: 'image', alt: 'Try a different document (redacted)', file: 'Different document.png', caption: 'Try a different document', redacted: true }
      ]
    },
    {
      name: 'Regulated ads authorization',
      title: 'Safer corners of a riskier internet',
      blurb: "Every time drug, gambling or CBD content shows up in your feed, someone decided it was safe to be there. That decision was mine, and when I started the process took 28 days. As design lead (and later product manager) I ran verification for the internet's most regulated categories for gambling, prescription drugs, CBD, addiction treatment centers, and crypto. On paper, it was a redesign. In practice, I pushed us to rebuild the platform from the ground up, centered on three core features: onboarding, permission sharing and status tracking. We shipped six months early and got verification down to 2 days.",
      year: '[Year]', date: '[Month Year]', surface: 'Meta Business Suite',
      playDesc: 'Authorization flows for advertisers in regulated categories, including online gambling, prescription drugs and CBD.',
      media: [
        { src: 'assets/work/regulated-01.mp4', type: 'video', alt: 'Prescription drugs onboarding', file: 'Rx onboarding.mov', caption: 'Prescription drugs onboarding' },
        { src: 'assets/work/regulated-02.jpg', type: 'image', alt: 'Prescription drug ads panel with the Request authorization menu open', file: 'Request authorization.png', caption: 'Requesting authorization for an ad account' },
        { src: 'assets/work/regulated-03.mp4', type: 'video', alt: 'Extending an existing CBD authorization to more ad accounts', file: 'Extend CBD.mov', caption: 'Extending an existing CBD authorization' }
      ]
    },
    {
      name: 'Localized data cards',
      title: 'Building a tile family for every script and screen',
      blurb: "When a design system falls behind, teams don't complain. They quietly build their own workarounds. Our info and image tiles, among the most used components at Meta, couldn't keep up with the image-heavy, information-dense layouts teams needed. So I rebuilt them as a family: one set of tiles that works in every language, script and layout direction, from Hebrew to Hindi, across devices and accessibility needs, with room for whatever comes next. The goal was simple: everyone gets the same good experience, whoever they are and wherever they're reading. Within a month, teams stopped building workarounds and came back to the system.",
      year: '[Year]', date: '[Month Year]', surface: 'Data visualization',
      playDesc: 'Cards designed to hold up in any language and script, from English and German to Thai, Japanese, Arabic and Hebrew, including right-to-left layouts and dark mode.',
      media: [
        { src: 'assets/work/tiles-01.jpg', type: 'image', alt: 'Creator post', file: 'Creator post.png', caption: 'Creator post' },
        { src: 'assets/work/tiles-02.jpg', type: 'image', alt: 'Card system', file: 'Card system.png', caption: 'Card system' },
        { src: 'assets/work/tiles-03.jpg', type: 'image', alt: 'Localized wallpapers', file: 'Wallpapers.png', caption: 'Localized wallpapers' }
      ]
    },
    {
      name: 'Productivity Tooling',
      title: 'Bringing order to years of saved reports',
      blurb: "Marketers live in their reports. But after years of saved views, shared links and one-off exports, finding the right one meant scrolling through a long, nearly identical list and hoping the name gave it away. I led a redesign of the world’s most visited reporting tool with one goal: help people find what they need fast. We shipped 3 features: search, filtering and a visual refresh so marketers could find a report in seconds, not minutes.",
      year: '2019', date: 'September 2019', surface: 'Reporting',
      playDesc: 'How do we modernize our surfaces? Reporting, search and feature discovery for teams that live in spreadsheets.',
      media: [
        { src: 'assets/work/reports-01.jpg', type: 'image', alt: 'Weekly spend report table', file: 'Spend report.png', caption: 'Weekly spend report' },
        { src: 'assets/work/reports-02.jpg', type: 'image', alt: 'Feature card', file: 'Feature card.png', caption: 'Feature card' },
        { src: 'assets/work/reports-03.jpg', type: 'image', alt: 'Search panel with reports, creators and filters', file: 'Search panel.png', caption: 'Search across reports, creators and metrics' }
      ]
    }
  ],

  // Play: the video that the "Prototypes.mov" desktop icon opens ([project index, media index], counting from 0)
  prototype: [1, 0],

  // Play: images in the Scrapbook folder that can be dragged onto the desktop
  scrapbook: [
    { src: 'assets/play/sticker-grandma.webp', file: 'Grandma.png', alt: 'Grandma in cat-eye sunglasses, tinted blue', w: 150, r: -4 },
    { src: 'assets/play/sticker-sf.webp', file: 'Golden Gate.png', alt: 'Pixelated Golden Gate Bridge', w: 150, r: 3 },
    { src: 'assets/play/sticker-stamp.webp', file: 'Canada stamp.png', alt: 'Canada one-dollar stamp of the Vancouver skyline', w: 210, r: 0 }
  ]
};
