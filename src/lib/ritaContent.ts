// ─────────────────────────────────────────────────────────────────────────────
// Rita Mobile case study copy
// Edit this file to change any text on /work/rita-mobile.
// ─────────────────────────────────────────────────────────────────────────────

export const header = {
  kicker: "Rita Mobile: Desktop to Native App",
  title: "Translating a Desktop MVP into a Native Mobile App",
  description:
    "Rita is an AI-powered career navigation platform that helps users grow through personalized, intelligent growth journeys. It was built desktop-first as an MVP to pitch investors and prep for launch. After stakeholder discussions, the company pivoted to mobile as the launch MVP. That's what I did.",
  meta: {
    team: "Me + Design Lead",
    whatIDid: "Mobile Product Design",
    skills: "Information Architecture · Interaction Design · Design Systems",
    tools: "Figma & Claude",
  },
};

export const sections = {
  challenge: {
    kicker: "The Challenge",
    heading: "Translating a finished desktop product to mobile, one flow at a time",
    body: [
      "The desktop product already had a complete, working design: a persistent sidebar, a dense calendar for managing weekly tasks, and a Growth Journey roadmap built from numbered pathway components. None of it could just be resized. Each piece needed its own decision about what stayed, what changed shape, and what mobile needed that desktop never did.",
    ],
    howMightWe: "Translate a fully designed desktop MVP to mobile without losing its logic?",
  },

  threeCase: {
    kicker: "The Solution",
    heading: "Three flows, three kinds of judgment",
    cases: [
      {
        n: "01",
        label: "Navigation",
        title: "Information architecture",
        question: "How do you take persistent desktop navigation and fit it into limited mobile real estate?",
        shows: "Prioritization, platform conventions",
      },
      {
        n: "02",
        label: "Calendar + Tasks",
        title: "Complex workflows",
        question: "How do you translate information-dense productivity behavior to a small screen?",
        shows: "Simplifying complexity",
      },
      {
        n: "03",
        label: "Growth Journey",
        title: "Design system",
        question: "How do existing pathway components behave in a different context?",
        shows: "Component thinking, system evolution",
      },
    ],
  },

  approach: {
    kicker: "My Approach",
    heading: "No discovery phase. The problem was already defined.",
    body: "Study the desktop product, audit what carries over, research mobile patterns, explore directions, defend decisions in weekly review, refine details, extend the design system. When a decision got pushback, it went back to exploring, not forward to the next step.",
    steps: [
      { n: "01", label: "Study the desktop product", detail: "Flows, components, locked decisions" },
      { n: "02", label: "Audit what carries over", detail: "Reuse, adapt, or build new" },
      { n: "03", label: "Research mobile patterns", detail: "iOS conventions, nav + calendar refs" },
      { n: "04", label: "Explore directions", detail: "Multiple concepts per flow" },
      { n: "05", label: "Defend decisions", detail: "Weekly review with my design lead" },
      { n: "06", label: "Refine details", detail: "Copy, states, empty states" },
      { n: "07", label: "Extend the design system", detail: "Document patterns, build components" },
    ],
  },

  // Case 01: Navigation
  navProblem: {
    kicker: "Case 01: Navigation",
    heading: "All 9 nav items on desktop live in one always-visible sidebar",
    body: "Desktop's sidebar holds nine items with no real-estate limit: Notifications, Home, Growth Journey, Careers, Events, Resources, Account, About Rita, Log out.",
  },

  navPriority: {
    kicker: "Sorting the List",
    heading: "Designing for mobile cannot always follow the same pattern",
    body: "Making a decision about what's core, what's occasional, and what's just account housekeeping.",
    groups: [
      { label: "Primary", sub: "Core destinations", items: ["Home", "Growth Journey", "Careers"] },
      { label: "Secondary", sub: "Visited occasionally", items: ["Events", "Resources"] },
      { label: "Utility", sub: "Account and app actions", items: ["Notifications", "Account", "About Rita", "Log out"] },
    ],
  },

  navExplore: {
    kicker: "Explorations",
    heading: "Next, I explored where everything could live",
    body: "Five structures, each a different answer to where secondary and utility items should go.",
    versions: [
      { v: "V1", label: "Five tabs", chosen: false },
      { v: "V2", label: "Four tabs + More", chosen: true },
      { v: "V3", label: "Log out under Account", chosen: false },
      { v: "V4", label: "Account side drawer", chosen: false },
      { v: "V5", label: "Hamburger side drawer", chosen: false },
    ],
  },

  navRationale: {
    kicker: "Documenting the Tradeoffs",
    heading: "Why Version 2 won",
    body: "Four tabs plus More kept primary destinations one tap away, matching the standard iOS and Android pattern. Secondary items sit one tap deeper: progressive disclosure keeping daily destinations instantly reachable and occasional ones out of the way until needed.",
    table: [
      {
        v: "V1",
        label: "Five tabs",
        layout: "Home, Journey, Careers, Events, Menu. Secondary and utility nav inside Menu.",
        strengths: ["All primary destinations one tap away"],
        weaknesses: ["Events takes a primary slot without daily use", "Five tabs crowd the bar"],
        chosen: false,
      },
      {
        v: "V2",
        label: "Four tabs + More",
        layout: "Home, Journey, Careers, More. Notifications + Account in the top bar.",
        strengths: [
          "Primary destinations always one tap away",
          "Secondary and utility nav in one predictable menu",
          "Standard iOS/Android pattern",
        ],
        weaknesses: ["Secondary items are one tap deeper", "Lower discoverability for items in More"],
        chosen: true,
      },
      {
        v: "V3",
        label: "Log out under Account",
        layout: "Same as V2, but Log out moves under Account.",
        strengths: ["Groups Log out with account settings"],
        weaknesses: ["Utility nav split across two locations"],
        chosen: false,
      },
      {
        v: "V4",
        label: "Account side drawer",
        layout: "Events gets a tab. Secondary and utility nav in a side drawer that opens from Account.",
        strengths: ["Familiar pattern (LinkedIn)"],
        weaknesses: ["Events takes a primary slot", "Secondary nav hidden behind Account"],
        chosen: false,
      },
      {
        v: "V5",
        label: "Hamburger side drawer",
        layout: "Account gets a tab. Secondary and utility nav in a side drawer behind a hamburger icon.",
        strengths: ["Scales to any number of items"],
        weaknesses: ["Account takes a primary slot", "Unlabeled icon in the hardest-to-reach corner"],
        chosen: false,
      },
    ],
  },

  navFinal: {
    kicker: "The Mapping",
    heading: "Every sidebar item maps to a mobile home",
    body: "Notifications and Account became persistent top-bar icons instead of competing for a tab slot. Home, Journey, and Careers kept their own place in the tab bar, always one tap away. Everything else, Events, Resources, About Rita, Log out, moved into one predictable More menu.",
  },

  // ── Case 02: Calendar / Action Hub ───────────────────────────────────────
  calendarProblem: {
    kicker: "Case 02: Action Hub",
    heading: "The Action Hub has two views",
    body: "The Action Hub is where you work through the week's action items. Schedule View shows your action items alongside the rest of your calendar. List View shows just your action items. Both needed a mobile equivalent that kept the logic but fit a single column.",
  },

  calendarSchedule: {
    kicker: "Schedule View",
    heading: "Seven-day grid becomes one day plus a picker",
    body: "Schedule had the biggest shift. Desktop shows a seven-day grid, and that doesn't fit a phone, so it became one day at a time with a weekday picker to jump between days. The anchored popover became its own screen, with the same actions in the same order. And I assumed narrow width would be the problem for cards, but when I measured, a single-day view actually gives each card more width than desktop's day columns. What carried over: the color-coded item types, status colors, and your synced events.",
    changed: [
      { from: "Seven-day grid", to: "one day + picker" },
      { from: "Anchored popover", to: "own screen" },
      { from: "Narrow columns", to: "full-width cards" },
    ],
    carriedOver: ["Color-coded item types", "Status colors and pills", "Events + synced calendar"],
  },

  calendarList: {
    kicker: "List View",
    heading: "Full detail becomes a scannable card",
    body: "For the list, I used progressive disclosure. On desktop, every card shows its full description, tag, and inline actions. On mobile, cards show only what you need to scan: title, time, and status. Everything else is one tap away. The toggle and status colors carried over unchanged.",
    changed: [
      { from: "Full detail", to: "title, time, status" },
      { from: "Inline actions", to: "actions screen" },
      { from: "Status sections", to: "status on each card" },
    ],
    carriedOver: ["List / Schedule toggle", "Status colors and pills", "This week's action items only"],
  },

  calendarFinal: {
    kicker: "What Shipped",
    heading: "Three decisions holding the mobile calendar together",
    body: "A pathway snapshot at the top doubles as an entry point to Growth Journey, keeping progress visible one tap from daily work. The day view replaced desktop's seven-day grid with a weekday picker: jump to any day in one tap, or swipe between days. Each action item card shows only what's needed to scan the day, title, time, status, and tapping opens that item's actions on its own screen, keeping the day view uncluttered.",
  },

  // ── Case 03: Growth Journey ───────────────────────────────────────────────
  journeyProblem: {
    kicker: "Case 03: Growth Journey",
    heading: "If Action Hub is your week, Growth Journey is the whole path",
    body: "The goal is to answer one question in a single glance: where am I in my journey? Desktop shows five pathways side by side, each represented by a large background numeral.",
  },

  journeyCompare: {
    kicker: "Growth Journey",
    heading: "The same journey, compressed for mobile",
    body: "Desktop shows everything at once. Mobile keeps the same information, just restructured for a narrow screen: the story collapses behind a tap, pace reads as a word instead of a date, and progress moves to the top.",
  },

  journeyReuse: {
    kicker: "Reuse, Not Reinvent",
    heading: "Roadmap to stepper",
    body: "I explored five directions for the roadmap, and the answer was already in the product. The Action Hub's sidebar showed the same pathways vertically, with numbered badges. So instead of inventing something new, I scaled that pattern up into a vertical stepper. It was already in the design system, it keeps mobile consistent with desktop, and it was the lowest-risk option.",
  },

  journeyFinal: {
    kicker: "What Shipped",
    heading: "Three refinements, each cutting friction",
    body: "The journey description collapses behind a Read More, since the story behind a journey matters on day one, then gets in the way. Progress became a bar instead of a date you have to compare to your target. Where desktop showed pace as a raw date, mobile just says it: on track, ahead, or behind. And the full pathway row became the tap target, borrowed from the Action Hub's own badge list, an easier target one-handed and obviously tappable.",
    changed: [
      { from: "Full story", to: "collapsed behind Read More" },
      { from: "Progress card", to: "progress bar up top" },
      { from: "Pace as a date", to: "on track, ahead, or behind" },
      { from: "Horizontal roadmap", to: "vertical stepper" },
    ],
    carriedOver: ["Journey target", "Five pathways, same order", "Status for each pathway"],
  },

  // ── Zoom out ──────────────────────────────────────────────────────────────
  framework: {
    kicker: "The Pattern Behind Every Decision",
    heading: "Reuse, Adapt, Extend",
    body: "Across all three cases, every decision came down to one of three questions.",
    columns: [
      {
        label: "Reuse",
        question: "Does it already work on a phone?",
      },
      {
        label: "Adapt",
        question: "Does the idea hold, but not the layout?",
      },
      {
        label: "Extend",
        question: "Is this a problem desktop never had?",
      },
    ],
  },

};

export const takeaways = {
  kicker: "Key Takeaways",
  heading: "Key Takeaways",
  items: [
    {
      n: "01",
      heading: "Outcome",
      body: "Rita's mobile MVP has a complete, consistent foundation: nav, Action Hub, and Growth Journey, all built on the existing design system.",
    },
    {
      n: "02",
      heading: "What I'd do differently",
      body: "Prototype the interactions earlier. Swiping between days and tapping into actions are about feel, and static frames can't show that.",
    },
    {
      n: "03",
      heading: "What's next",
      body: "Put the mobile MVP in front of target users, turning my assumptions into evidence and tightening the design before launch.",
    },
  ],
};
