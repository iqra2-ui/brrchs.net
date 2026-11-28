/**
 * Buyer community threads — original Q&A only.
 * Do not paraphrase blog posts here (duplicate-content risk).
 * Forum routes stay noindex; content still must be unique for UX and brand trust.
 */

export interface ForumComment {
  author: string;
  age: string;
  score: number;
  body: string;
  replies?: ForumComment[];
}

export interface ForumPost {
  slug: string;
  category: string;
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  title: string;
  excerpt: string;
  author: string;
  age: string;
  /** ISO date for client-side “latest” sorting (not tied to blog posts). */
  publishedAt: string;
  commentsCount: number;
  upvotes: number;
  flair?: string;
  body: string[];
  comments: ForumComment[];
}

export const forumCategories = [
  { name: 'Checkout & Delivery', tone: 'purple', icon: 'package' },
  { name: 'Loader & Setup', tone: 'blue', icon: 'settings' },
  { name: 'Patch Day', tone: 'orange', icon: 'refresh' },
  { name: 'Account & Spoofer', tone: 'green', icon: 'shield' },
] as const;

export const forumPosts: ForumPost[] = [
  {
    slug: 'portal-key-delay',
    category: 'Checkout & Delivery',
    categoryTone: 'purple',
    title: 'Paid 20 min ago — portal key still not in email?',
    excerpt:
      'Order confirmation showed up, but the portal invite is missing. What do buyers usually check before opening a ticket?',
    author: 'jayy7',
    age: '3 hours ago',
    publishedAt: '2026-11-26T18:40:00.000Z',
    commentsCount: 4,
    upvotes: 41,
    flair: 'Delivery',
    body: [
      'Finished checkout through the partner page and got the payment receipt. Still no portal login in my inbox after about twenty minutes. Spam is empty too.',
      'Is there a normal delay after busy patch nights, or should I already ping support with the order ID?',
    ],
    comments: [
      {
        author: 'miraa',
        age: '2 hours ago',
        score: 19,
        body: 'Same thing happened to me last week. Key landed ~35 minutes later. Check promotions/spam folders and search for “portal” — the subject line is easy to miss.',
      },
      {
        author: 'rr_support',
        age: '2 hours ago',
        score: 27,
        body: 'If the receipt is there, wait up to an hour on patch nights. After that open Support with the order ID only — never paste full card details in Discord.',
        replies: [
          {
            author: 'jayy7',
            age: '1 hour ago',
            score: 6,
            body: 'Got it. Sitting tight and watching spam. Will ticket with order ID if nothing by the hour mark.',
          },
        ],
      },
      {
        author: 'kev09',
        age: '55 min. ago',
        score: 8,
        body: 'Also make sure you used the same email on checkout and Discord. Mixed emails are the #1 “missing key” report I see.',
      },
    ],
  },
  {
    slug: 'windows-defender-quarantine',
    category: 'Loader & Setup',
    categoryTone: 'blue',
    title: 'Defender quarantined the portal zip — safe to restore?',
    excerpt:
      'Windows flagged the download as suspicious. Looking for what other buyers did without disabling Defender forever.',
    author: 'qlane',
    age: '5 hours ago',
    publishedAt: '2026-11-26T16:10:00.000Z',
    commentsCount: 3,
    upvotes: 36,
    flair: 'Windows',
    body: [
      'Fresh Windows 11 install. Portal download gets yanked into quarantine the second I extract it. Not asking anyone to turn off AV forever — just what worked for you.',
      'I’m on a dedicated gaming PC, not my work machine.',
    ],
    comments: [
      {
        author: 'BoxPC',
        age: '4 hours ago',
        score: 22,
        body: 'I restore that one file from quarantine, then add the portal folder as an exclusion — not the whole drive. Re-download if the hash looks truncated.',
      },
      {
        author: 'SamR',
        age: '3 hours ago',
        score: 15,
        body: 'Unsigned loaders trip heuristics a lot. Confirm you grabbed it from the portal after login, not a random Discord DM. If Defender keeps eating it, ticket Support with the exact threat name string.',
      },
      {
        author: 'qlane',
        age: '2 hours ago',
        score: 4,
        body: 'Folder exclusion fixed it. Leaving SmartScreen on for browsers.',
      },
    ],
  },
  {
    slug: 'status-updating-wait',
    category: 'Patch Day',
    categoryTone: 'orange',
    title: 'Banner says Updating — do I keep launching or sit out?',
    excerpt:
      'Steam pushed a client update an hour ago. Status flipped to Updating. What do regulars do during that window?',
    author: 'foxx_',
    age: '6 hours ago',
    publishedAt: '2026-11-26T14:55:00.000Z',
    commentsCount: 3,
    upvotes: 58,
    flair: 'Status',
    body: [
      'Homepage banner went from Online → Updating right after the Steam download finished. Tempted to keep clicking Launch just in case.',
      'How long do Updating windows usually last for you, and do you close the loader completely?',
    ],
    comments: [
      {
        author: 'OldPatch',
        age: '5 hours ago',
        score: 31,
        body: 'Sit out. Relaunching mid-update just burns time and sometimes corrupts the local cache. Wait until the banner is Online again, then update from the portal.',
      },
      {
        author: 'rr_support',
        age: '5 hours ago',
        score: 24,
        body: 'Close the loader, leave Discord #status open, and don’t queue Open World until Online returns. Updating is not “maybe it still works.”',
      },
      {
        author: 'foxx_',
        age: '4 hours ago',
        score: 5,
        body: 'Closed it. Watching #status. Thanks.',
      },
    ],
  },
  {
    slug: 'second-pc-license',
    category: 'Checkout & Delivery',
    categoryTone: 'purple',
    title: 'Can one license cover my desktop and a laptop?',
    excerpt:
      'Traveling next month — wondering if portal seats are single-machine or if anyone got a second seat without buying twice.',
    author: 'coastie22',
    age: '8 hours ago',
    publishedAt: '2026-11-26T12:20:00.000Z',
    commentsCount: 3,
    upvotes: 29,
    flair: 'License',
    body: [
      'Main rig at home, thin laptop for trips. Same Steam account. Do people run the loader on both, or does HWID lock you to one box?',
    ],
    comments: [
      {
        author: 'rr_support',
        age: '7 hours ago',
        score: 21,
        body: 'Treat it as one active machine unless Support says otherwise for your product. Swapping PCs usually means a reset request — don’t hot-swap every day.',
      },
      {
        author: 'miraa',
        age: '6 hours ago',
        score: 11,
        body: 'I travel with one laptop only. Tried dual-boxing once and the portal kicked the older session. Not worth the drama.',
      },
      {
        author: 'coastie22',
        age: '5 hours ago',
        score: 3,
        body: 'Fair. I’ll keep the laptop as the travel box and leave the desktop cold while I’m gone.',
      },
    ],
  },
  {
    slug: 'obs-game-capture-bleed',
    category: 'Loader & Setup',
    categoryTone: 'blue',
    title: 'ESP shows up on Twitch VOD with Game Capture — any OBS tips?',
    excerpt:
      'Preview looked clean, VOD still showed boxes. Looking for capture settings that worked for other streamers here.',
    author: 'eliclips',
    age: '9 hours ago',
    publishedAt: '2026-11-26T11:05:00.000Z',
    commentsCount: 4,
    upvotes: 47,
    flair: 'Streaming',
    body: [
      'Using OBS 30, Game Capture on ROB RUN, dual monitor. Live preview looked fine but last night’s VOD clearly had ESP boxes.',
      'Anyone fixed bleed without switching to a second PC?',
    ],
    comments: [
      {
        author: 'streamguy',
        age: '8 hours ago',
        score: 18,
        body: 'Record a 30-second local file with the exact scene you go live with — don’t trust the preview. If the file shows overlays, change capture method before you stream again.',
      },
      {
        author: 'BoxPC',
        age: '7 hours ago',
        score: 14,
        body: 'Game Capture + certain overlays still composite. I use Display Capture on the game monitor only and keep chat on the other screen. Also disable any “anti-cheat compatibility” hooks you don’t need.',
      },
      {
        author: 'eliclips',
        age: '6 hours ago',
        score: 5,
        body: 'Local recording caught it. Switching to display capture for a test tonight.',
        replies: [
          {
            author: 'streamguy',
            age: '5 hours ago',
            score: 4,
            body: 'Good call. Re-test after every loader update — capture behavior shifts more than people expect.',
          },
        ],
      },
    ],
  },
  {
    slug: 'hwid-after-mobo-swap',
    category: 'Account & Spoofer',
    categoryTone: 'green',
    title: 'New motherboard — do I need HWID before first launch?',
    excerpt:
      'Hardware upgrade finished. Old install wiped. Unsure whether to open the spoofer first or just log into Steam.',
    author: 'garagepc',
    age: '11 hours ago',
    publishedAt: '2026-11-26T09:40:00.000Z',
    commentsCount: 3,
    upvotes: 33,
    flair: 'HWID',
    body: [
      'Swapped mobo + NVMe. Clean Windows. Same Steam account that previously had a hardware flag months ago.',
      'Order of operations for people who already own the spoofer?',
    ],
    comments: [
      {
        author: 'SamR',
        age: '10 hours ago',
        score: 20,
        body: 'Portal first, spoofer guide second, game last. Don’t launch ROB RUN “just to see” before the reset flow your product docs describe.',
      },
      {
        author: 'OldPatch',
        age: '9 hours ago',
        score: 12,
        body: 'I ticketed Support with the new hardware note + order ID and waited for their reply before touching Steam. Took a few hours but avoided a double flag.',
      },
      {
        author: 'garagepc',
        age: '8 hours ago',
        score: 2,
        body: 'Ticket sent. Leaving Steam closed until they answer.',
      },
    ],
  },
  {
    slug: 'refund-window-question',
    category: 'Checkout & Delivery',
    categoryTone: 'purple',
    title: 'Opened portal once — still inside refund window?',
    excerpt:
      'Key activated, never launched the game. Reading Terms before I ask Support. Curious what others were told.',
    author: 'toddm',
    age: '14 hours ago',
    publishedAt: '2026-11-26T06:15:00.000Z',
    commentsCount: 2,
    upvotes: 22,
    flair: 'Billing',
    body: [
      'Activated the portal to read the setup PDF, decided the timing is bad with exams. Haven’t launched ROB RUN.',
      'Anyone get a refund after portal login but zero game launches?',
    ],
    comments: [
      {
        author: 'rr_support',
        age: '13 hours ago',
        score: 16,
        body: 'Refunds follow the Terms page, not Discord lore. Open Support with order ID and say whether the loader was launched. Don’t assume activation alone blocks or guarantees a refund.',
      },
      {
        author: 'toddm',
        age: '12 hours ago',
        score: 3,
        body: 'Read Terms again and ticketed cleanly. Appreciate the straight answer.',
      },
    ],
  },
  {
    slug: 'vpn-with-loader',
    category: 'Loader & Setup',
    categoryTone: 'blue',
    title: 'Does anyone run a VPN alongside the loader?',
    excerpt:
      'Traveling on hotel Wi-Fi. Wondering if VPN + portal causes login loops or just slower updates.',
    author: 'hotelwifi',
    age: '1 day ago',
    publishedAt: '2026-11-25T20:05:00.000Z',
    commentsCount: 3,
    upvotes: 19,
    flair: 'Network',
    body: [
      'Hotel network is locked down. Thinking of Mullvad or similar while updating the portal. Any hard fails I should know about?',
    ],
    comments: [
      {
        author: 'BoxPC',
        age: '22 hours ago',
        score: 13,
        body: 'I split-tunnel: VPN for browser only, loader + game on the raw NIC. Full-tunnel VPN gave me portal timeouts twice.',
      },
      {
        author: 'miraa',
        age: '20 hours ago',
        score: 9,
        body: 'If you must VPN the whole PC, connect VPN first, then open portal, then game. Flipping mid-session is what broke auth for me.',
      },
      {
        author: 'hotelwifi',
        age: '18 hours ago',
        score: 2,
        body: 'Split-tunnel it is. Thanks.',
      },
    ],
  },
  {
    slug: 'ugc-docs-checklist',
    category: 'Account & Spoofer',
    categoryTone: 'green',
    title: 'UGC appeal — what screenshots actually helped?',
    excerpt:
      'Steam restriction after a false report wave. Collecting docs before buying UGC help. Want a practical checklist.',
    author: 'nateee',
    age: '1 day ago',
    publishedAt: '2026-11-25T17:30:00.000Z',
    commentsCount: 3,
    upvotes: 27,
    flair: 'UGC',
    body: [
      'Not looking for magic unbans — just what evidence people attached that Support said was useful: purchase history, VAC? timestamps, etc.',
    ],
    comments: [
      {
        author: 'rr_support',
        age: '23 hours ago',
        score: 18,
        body: 'Order ID, Steam restriction email (full header if you have it), approximate date of the flag, and whether you already opened a Steam ticket. Blurry phone pics of the whole desktop help nobody.',
      },
      {
        author: 'kev09',
        age: '21 hours ago',
        score: 10,
        body: 'I included a timeline: last clean session → when the mail arrived → what I already tried. Cut the wait a lot versus “pls unban.”',
      },
      {
        author: 'nateee',
        age: '19 hours ago',
        score: 4,
        body: 'Building that timeline now. Appreciate it.',
      },
    ],
  },
  {
    slug: 'free-roam-only-test',
    category: 'Patch Day',
    categoryTone: 'orange',
    title: 'After Online returns, do you smoke-test Free Roam first?',
    excerpt:
      'Curious about a short checklist people run before jumping straight into Heists on patch day.',
    author: 'kaii',
    age: '1 day ago',
    publishedAt: '2026-11-25T15:00:00.000Z',
    commentsCount: 3,
    upvotes: 31,
    flair: 'Routine',
    body: [
      'Banner flipped back to Online. I used to dive into ranked immediately and regret it. What’s your 5-minute smoke test?',
    ],
    comments: [
      {
        author: 'OldPatch',
        age: '23 hours ago',
        score: 17,
        body: 'Free Roam only: overlay visible, hotkeys respond, no crash on first inventory open, then quit. If that passes I queue. If not, I stop and re-read #status.',
      },
      {
        author: 'foxx_',
        age: '22 hours ago',
        score: 8,
        body: 'Same, plus I check the portal build number matches what #status posted. Mismatch = wait.',
      },
      {
        author: 'kaii',
        age: '20 hours ago',
        score: 3,
        body: 'Writing that on a sticky note next to the monitor.',
      },
    ],
  },
  {
    slug: 'discord-ticket-format',
    category: 'Checkout & Delivery',
    categoryTone: 'purple',
    title: 'What does a “good” Discord support ticket look like?',
    excerpt:
      'Trying not to spam Support. Want a template that gets answered without ten follow-ups.',
    author: 'robnew',
    age: '2 days ago',
    publishedAt: '2026-11-24T21:10:00.000Z',
    commentsCount: 2,
    upvotes: 24,
    flair: 'Support',
    body: [
      'Every ticket I’ve seen in public channels is either a novel or “help.” Looking for a minimal structure that still has enough context.',
    ],
    comments: [
      {
        author: 'rr_support',
        age: '2 days ago',
        score: 25,
        body: 'Subject + order ID + Windows version + what you already tried + one screenshot of the exact error. That’s it. No life story, no password, no remote-desktop offers.',
      },
      {
        author: 'robnew',
        age: '2 days ago',
        score: 4,
        body: 'Copied. Sending that format next time.',
      },
    ],
  },
  {
    slug: 'skin-changer-local-only',
    category: 'Loader & Setup',
    categoryTone: 'blue',
    title: 'Skin Changer — friends still see default skins, right?',
    excerpt:
      'Bought Skin Changer for loadout fun. Confirming it’s local preview only before I look silly in a party.',
    author: 'latejoin',
    age: '2 days ago',
    publishedAt: '2026-11-24T18:45:00.000Z',
    commentsCount: 2,
    upvotes: 18,
    flair: 'Cosmetics',
    body: [
      'Menu lets me unlock previews locally. Squad mate said I still looked default on their screen. Just confirming that’s expected.',
    ],
    comments: [
      {
        author: 'SamR',
        age: '2 days ago',
        score: 14,
        body: 'Expected. Local cosmetic preview does not replicate skins to other clients. If you need shared cosmetics, that’s a different (usually unsupported) problem.',
      },
      {
        author: 'latejoin',
        age: '2 days ago',
        score: 2,
        body: 'Perfect — keeping it for my eyes only then.',
      },
    ],
  },
  {
    slug: 'cloud-dma-without-card',
    category: 'Loader & Setup',
    categoryTone: 'blue',
    title: 'Cloud DMA — anyone running without a physical DMA card?',
    excerpt:
      'Reading the product page. Want lived experience on latency and whether a local card is still required.',
    author: 'stackz4',
    age: '2 days ago',
    publishedAt: '2026-11-24T14:20:00.000Z',
    commentsCount: 3,
    upvotes: 26,
    flair: 'Cloud DMA',
    body: [
      'No hardware DMA budget. Cloud DMA page says card not required. Looking for real ping feel on Open World, not marketing lines.',
    ],
    comments: [
      {
        author: 'kev09',
        age: '2 days ago',
        score: 12,
        body: 'No card here. Feels fine on my fiber for overlays; I wouldn’t expect miracles on 80ms Wi-Fi. Follow the portal setup exactly once.',
      },
      {
        author: 'rr_support',
        age: '2 days ago',
        score: 11,
        body: 'Cloud DMA is the memory layer for the loader stack — still depends on your network and the live status banner. If status isn’t Online, don’t buy hoping Cloud DMA bypasses patches.',
      },
      {
        author: 'stackz4',
        age: '1 day ago',
        score: 3,
        body: 'Waiting for Online, then I’ll decide. Thanks for the network caveat.',
      },
    ],
  },
  {
    slug: 'shared-pc-risk',
    category: 'Account & Spoofer',
    categoryTone: 'green',
    title: 'Roommate uses the same PC — isolation tips?',
    excerpt:
      'Shared tower, separate Windows users. Worried about configs and Steam mixing. Looking for practical hygiene.',
    author: 'joeys',
    age: '3 days ago',
    publishedAt: '2026-11-23T19:50:00.000Z',
    commentsCount: 2,
    upvotes: 15,
    flair: 'Hygiene',
    body: [
      'We each have a Windows account and our own Steam. Still nervous about leftover portal folders. What do you lock down?',
    ],
    comments: [
      {
        author: 'BoxPC',
        age: '3 days ago',
        score: 11,
        body: 'Separate Windows users, separate Steam, portal installed only under your profile path, and log out of portal when you walk away. Don’t share Discord with purchase tickets visible.',
      },
      {
        author: 'joeys',
        age: '2 days ago',
        score: 2,
        body: 'Moved the install under my user folder. Feels cleaner already.',
      },
    ],
  },
  {
    slug: 'false-positive-eac-popup',
    category: 'Patch Day',
    categoryTone: 'orange',
    title: 'EAC “failed to initialize” with stock game — anyone else?',
    excerpt:
      'No loader running. Vanilla Steam launch failing EAC init after yesterday’s update. Collecting fixes that aren’t “reinstall Windows.”',
    author: 'noskins',
    age: '3 days ago',
    publishedAt: '2026-11-23T16:05:00.000Z',
    commentsCount: 3,
    upvotes: 21,
    flair: 'EAC',
    body: [
      'Important: loader was closed. Pure Steam + ROB RUN. EAC init fails. Wondering if this is a known Steam-side mess today.',
    ],
    comments: [
      {
        author: 'OldPatch',
        age: '3 days ago',
        score: 13,
        body: 'Verify game files, delete the EasyAntiCheat folder inside the game dir and let Steam repair, reboot, then try again. Overlay software (Discord, NVIDIA) can also block init.',
      },
      {
        author: 'rr_support',
        age: '3 days ago',
        score: 10,
        body: 'If pure Steam fails, it’s not a cheat-product issue — fix the game first. Don’t open the loader until a vanilla launch works.',
      },
      {
        author: 'noskins',
        age: '2 days ago',
        score: 4,
        body: 'Repair + closing NVIDIA overlay fixed it. Posting in case someone else hits this.',
      },
    ],
  },
  {
    slug: 'which-tier-for-loot-routes',
    category: 'Checkout & Delivery',
    categoryTone: 'purple',
    title: 'Mostly loot routes / heists — overkill to jump straight to Elite?',
    excerpt:
      'Not a sweaty PvP main. Want awareness + loot help without paying for modules I will never touch.',
    author: 'dezloot',
    age: '3 days ago',
    publishedAt: '2026-11-23T12:40:00.000Z',
    commentsCount: 3,
    upvotes: 34,
    flair: 'Tiers',
    body: [
      'I play Heists and loot loops more than street PvP. Product page is a lot. Do people in a similar playstyle stay on a lower combat suite or go Elite for farm helpers?',
    ],
    comments: [
      {
        author: 'kev09',
        age: '3 days ago',
        score: 15,
        body: 'I went Elite for loot helpers and patch priority. If you never want soft aim, compare the utilities hub before you pay for combat modules you won’t enable.',
      },
      {
        author: 'miraa',
        age: '2 days ago',
        score: 9,
        body: 'Read the live module list on the Elite page the day you buy — features shift after patches. Don’t decide from a month-old YouTube video.',
      },
      {
        author: 'dezloot',
        age: '2 days ago',
        score: 3,
        body: 'Checking utilities + Elite list tonight against how I actually play. Helpful.',
      },
    ],
  },
];

export function getForumPost(slug: string): ForumPost | undefined {
  return forumPosts.find((post) => post.slug === slug);
}
