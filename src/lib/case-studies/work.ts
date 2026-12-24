import type { CaseStudy } from "./types";

export const workCaseStudies: Record<string, CaseStudy> = {
  anubhuti: {
    tagline:
      "One app for parents, teachers and school admin, on iOS, Android and the web.",
    status: "Live on the App Store, Google Play and the web",
    role: "I am the sole developer. I built the app, the API and the database, took it through both app stores, and led the v2.0.0 release that fixed 17 performance, security and reliability issues.",
    problem:
      "The school relied on notice boards and WhatsApp groups to reach families. Attendance, homework, photos, leave and fees needed one shared place. The app now serves about 200 parents and 15 teachers, plus school admin.",
    results: [
      { value: "16 ms", label: "To load an album's tags, down from about 2,000 ms" },
      { value: "205 → 1", label: "Requests needed to load those tags" },
      { value: "1,222 → 3", label: "Database rows read per file lookup" },
      { value: "0.92 MB", label: "Web bundle, down from 5.0 MB" },
    ],
    architecture: [
      {
        label: "One codebase",
        detail:
          "Expo and React Native produce the iOS, Android and web apps from the same TypeScript code: 58 screens in total.",
      },
      {
        label: "Screen cache",
        detail:
          "Screens show the last known data at once, then refresh it in the background.",
      },
      {
        label: "API",
        detail:
          "A Node.js and Express API checks who is signed in and what their role allows before returning anything.",
      },
      {
        label: "Database",
        detail:
          "MySQL holds the school's records. Indexes and unique constraints keep reads fast and data consistent.",
      },
      {
        label: "Media pipeline",
        detail:
          "Photos get thumbnails and videos get poster images, so the gallery never loads full files just to show a grid.",
      },
      {
        label: "Push notifications",
        detail:
          "Firebase Cloud Messaging delivers school updates to parents' and teachers' phones.",
      },
    ],
    features: [
      {
        title: "Attendance and leave",
        detail:
          "Teachers record attendance and parents apply for leave in the same app, with the two linked. Leave can cover up to 30 days back, and the server checks for overlapping dates and valid lengths.",
      },
      {
        title: "Consent-aware gallery",
        detail:
          "Photos and videos are shown according to each family's consent settings. The grid adapts from three columns on phones to four or five on wider screens, and loads tiles in small batches so scrolling stays smooth.",
      },
      {
        title: "Notices, homework and push",
        detail:
          "Teachers publish notices and homework, and push notifications tell families about updates. Forms warn before unsaved work is lost, and notifications load in pages.",
      },
      {
        title: "Fees and transport",
        detail:
          "Fees and transport rosters sit beside the daily school updates. Families do not need a separate channel for them.",
      },
      {
        title: "Sign-in and role-based access",
        detail:
          "Users sign in with a one-time code sent by SMS. I tightened which student fields each role can see, made sign-in input parsing strict, and added rate limits and clear error messages.",
      },
      {
        title: "Separate staging app",
        detail:
          "The staging build installs next to the production app on the same phone, so testing never touches real data. Releases move forward from one tested version to the next, with backups taken before each production deploy.",
      },
    ],
    challenges: [
      {
        title: "Loading an album in one request",
        problem:
          "Opening an album sent one request per photo to fetch its tags. A large album meant 205 requests and about two seconds of waiting.",
        solution:
          "I added a bulk endpoint that returns the tags for the whole album at once. The same work now takes one request and about 16 ms.",
      },
      {
        title: "Fast file access with permission checks",
        problem:
          "Every photo and video request checks permission first. That check scanned 1,222 rows because the lookup columns had no indexes.",
        solution:
          "I indexed the three lookup columns, which cut the read to 3 rows. A short-lived cache and ETag support then took repeat requests from about 13 ms to 4 ms.",
      },
      {
        title: "Getting the school day right",
        problem:
          "Attendance belongs to a calendar day at the school, but phones and servers can disagree about what day it is. Weekend dates also needed to be stored as themselves, not moved to the nearest weekday.",
        solution:
          "I moved the date logic into one rule used by both the app and the server, fixed to Indian time. I then verified the result in production.",
      },
      {
        title: "Preventing duplicate records",
        problem:
          "A double tap, a network retry or two people saving at the same moment could each create the same record twice. Checking first and saving second is not enough when requests overlap.",
        solution:
          "I put a unique constraint in the database so only one write can win, and the second request receives the existing record. Forms ignore repeat taps, and the server treats identical submissions within 10 seconds as one.",
      },
      {
        title: "Passing App Store review",
        problem:
          "Apple returned the first submission under guideline 2.1(a). The cause was a missing origin setting that the navigation library needs for Handoff on iOS.",
        solution:
          "I traced it to the router's configuration, set the origin, raised the build number and resubmitted. The app was approved and has since moved on to version 2.0.0.",
      },
    ],
  },

  "im-portal": {
    tagline:
      "Shift production entry for an injection moulding plant that keeps working without a network.",
    status: "Reference build complete, Next.js rebuild in progress",
    role: "I merged three diverging versions into one working build, moved the backend to PHP and MySQL, and set up its end-to-end tests. I am now rebuilding it in Next.js.",
    problem:
      "Supervisors at a multi-machine plant need to log production, downtime and rejections for every shift. Tablets on the shop floor cannot count on a steady connection. The records still have to reach one central database and be ready for the company's ERP.",
    results: [
      { value: "61 / 61", label: "End-to-end API checks passing" },
      { value: "3 → 1", label: "Diverging versions merged into one build" },
      { value: "Thousands", label: "Of item variants in the plant's master data" },
      { value: "7 phases", label: "In the Next.js migration plan" },
    ],
    architecture: [
      {
        label: "Tablet entry",
        detail:
          "A supervisor logs item runs, downtime and rejections for each machine and shift in an installable web app.",
      },
      {
        label: "Offline storage",
        detail:
          "Entries are saved in the tablet's own IndexedDB store first, so work continues with no connection.",
      },
      {
        label: "Sync",
        detail:
          "When the connection returns, the tablet sends its saved shifts to the server.",
      },
      {
        label: "Central database",
        detail:
          "A PHP API writes each shift to MySQL and keeps parent and child records linked correctly.",
      },
      {
        label: "Dashboard and export",
        detail:
          "Admins see plant KPIs and Pareto charts, and download a per-shift file prepared for the ERP.",
      },
    ],
    features: [
      {
        title: "Offline-first entry",
        detail:
          "The whole entry flow runs without a network. Data is stored on the tablet and synced later, so a dropped connection does not stop a shift from being recorded.",
      },
      {
        title: "Per-machine shift logs",
        detail:
          "Each machine's shift holds its item runs, downtime and rejections together. Supervisors enter all three in one place.",
      },
      {
        title: "KPI dashboard and Paretos",
        detail:
          "Admins get plant KPIs in one view. Pareto charts show which causes matter most.",
      },
      {
        title: "ERP-ready export",
        detail:
          "Each shift can be exported in a format prepared for the ERP. Decimal values such as cycle times and weights come out clean.",
      },
      {
        title: "New design system",
        detail:
          "A presentation-only redesign is under way with shared design tokens. It follows one hard rule: no changes to data or logic. Screens are checked with screenshots from Android devices.",
      },
    ],
    challenges: [
      {
        title: "Two tablets, one shift",
        problem:
          "Two devices can upload the same machine and shift. A simple insert-or-update replaced the parent record's id, which attached existing entries to the wrong parent.",
        solution:
          "I changed the update so an existing record always keeps its id. A regression test now covers exactly this case.",
      },
      {
        title: "Moving to a new backend",
        problem:
          "The app was written for a hosted Postgres service. MySQL and PHP treat dates, times, booleans and joined data differently.",
        solution:
          "I built a thin PHP layer that converts each format explicitly. The app's own code runs against it in 61 automated end-to-end checks.",
      },
      {
        title: "Clean numbers in the export",
        problem:
          "Some decimals appeared in the export with long floating-point tails instead of the short values supervisors entered.",
        solution:
          "The cause was a server default for number precision, not the data. I set the correct precision when the app runs, so the export no longer depends on how a machine is configured.",
      },
      {
        title: "Respecting real item data",
        problem:
          "It is tempting to assume that every item code is unique. In a real plant, one code can have several mould and colour variants.",
        solution:
          "I checked the rule against the plant's master data and left that constraint out. Valid variants load without being rejected.",
      },
    ],
  },

  "ap-invoice": {
    tagline:
      "AI-extracted invoices with human review before anything is approved.",
    status: "Internal build",
    role: "I built the review application: the queue, the review screen, live updates, the audit log and the rules that keep shared invoice data safe.",
    problem:
      "AI can read an invoice quickly, but a finance team still needs to check the result. Reviewers need the original document and the extracted values together. They also need to know that nobody else has already acted on the same invoice.",
    results: [
      { value: "1", label: "Server-side poller that updates every open tab" },
      { value: "2 checks", label: "Behind each confidence label: fields present, totals add up" },
      { value: "0 PDFs", label: "Loaded by list and dashboard queries" },
    ],
    architecture: [
      {
        label: "AI extraction",
        detail:
          "An upstream workflow reads each incoming invoice and produces structured fields.",
      },
      {
        label: "Review queue",
        detail:
          "New invoices appear in a queue, and open tabs are told about them through server-sent events.",
      },
      {
        label: "Human review",
        detail:
          "A reviewer compares the PDF with the extracted fields and sees a clearly labelled confidence estimate.",
      },
      {
        label: "Guarded decision",
        detail:
          "Approve or reject only succeeds if the invoice is still waiting for review. Posting is simulated in this build.",
      },
      {
        label: "Audit log",
        detail: "Actions are recorded so the team can see what happened to an invoice.",
      },
    ],
    features: [
      {
        title: "Side-by-side review",
        detail:
          "The original PDF sits next to the extracted fields. Reviewers can check a value without switching windows.",
      },
      {
        title: "Invoice Copilot",
        detail:
          "A question-and-answer panel lets a reviewer ask about the invoice on screen. The decision stays with the reviewer.",
      },
      {
        title: "Exceptions and duplicates",
        detail:
          "Invoices that need extra attention have their own view. Duplicate detection points out likely repeats.",
      },
      {
        title: "Live queue",
        detail:
          "New invoices appear without a page refresh. One poller on the server informs every open tab.",
      },
      {
        title: "Dashboard and audit log",
        detail:
          "A KPI dashboard summarises the review work. The audit log keeps a record of actions.",
      },
    ],
    challenges: [
      {
        title: "One decision per invoice",
        problem:
          "More than one person or system can act on the same invoice. Without a guard, it could be approved twice.",
        solution:
          "Each decision is a compare-and-swap: the update only applies if the invoice is still pending review. Otherwise the reviewer is told it changed elsewhere and asked to refresh.",
      },
      {
        title: "Honest confidence scores",
        problem:
          "The extraction step returns a pass or fail, not a score for each field. Showing a percentage as if the model had produced it would mislead reviewers.",
        solution:
          "I calculate an estimate from whether fields are present and whether subtotal plus tax equals the total. The screen always labels it as a derived, heuristic value.",
      },
      {
        title: "Sharing data safely",
        problem:
          "The extraction workflow owns the invoice records. A structural change made by the review app could break it without warning.",
        solution:
          "I wrote down clear ownership rules and put them into the data layer. The review app keeps its own data separate and never changes the structure it does not own.",
      },
      {
        title: "Live updates without extra load",
        problem:
          "If every browser tab polls the database, load grows with every tab. Lists also become heavy if they carry the original documents.",
        solution:
          "One server-side poller sends new-invoice events to all tabs. List and dashboard queries leave the document out, and it loads only when someone opens that invoice.",
      },
    ],
  },

  "vendor-management": {
    tagline:
      "Outsourced software contracts, tracked from first draft to final payment.",
    status: "Built and CI-tested, not deployed",
    role: "I built the platform through all 15 phases of its roadmap, from the data model to Google sign-in, along with its tests and CI.",
    problem:
      "Running outsourced development means tracking contracts, stages, deliverables and payments with outside vendors. Management wanted one system of record for the whole engagement. They also wanted to see how much of the developer capacity they bought had been used.",
    results: [
      { value: "15 / 15", label: "Roadmap phases completed" },
      { value: "4 steps", label: "Tracked in one place: contract, stages, deliverables, payments" },
      { value: "4 checks", label: "On every push: build, types, lint and tests" },
    ],
    architecture: [
      {
        label: "Contract",
        detail: "A manager signs in, creates a contract and sends it to a vendor.",
      },
      {
        label: "Vendor access",
        detail:
          "The vendor opens a single-use link limited to that contract. No password or account setup is needed.",
      },
      {
        label: "Stages",
        detail:
          "Work moves through agreed stages, and each change checks that nobody else has updated the record first.",
      },
      {
        label: "Deliverables",
        detail: "The vendor submits work with attachments, and the manager reviews it.",
      },
      {
        label: "Payments",
        detail:
          "Payments are recorded against the contract, with protection against double submission.",
      },
      {
        label: "Audit and reports",
        detail:
          "An audit log and dashboards show what happened and how much purchased capacity is left.",
      },
    ],
    features: [
      {
        title: "Full contract lifecycle",
        detail:
          "A contract moves from draft to acceptance, staged work, review and payment. An accepted contract can also be ended early, with a required reason.",
      },
      {
        title: "Password-free vendor access",
        detail:
          "Vendors enter through a single-use link tied to one contract. They see that contract and nothing else.",
      },
      {
        title: "Capacity burn-down",
        detail:
          "Managers can see how purchased developer capacity is being used over time. This became a central goal once the real need was clear.",
      },
      {
        title: "Deliverable review",
        detail:
          "Vendors submit files against a stage, and managers review them in the same place. Notes keep the discussion beside the work.",
      },
      {
        title: "Audit log and dashboards",
        detail:
          "Actions are recorded in an audit log. Dashboards and reports give management an overview without asking for updates.",
      },
      {
        title: "CI on a real database",
        detail:
          "Every push runs the build, type checks, lint and tests in GitHub Actions. Tests run against a real MySQL service, not a mock.",
      },
    ],
    challenges: [
      {
        title: "Two people, one contract",
        problem:
          "A manager and a vendor can change the same contract or stage at the same time. A plain update would silently drop one of those actions.",
        solution:
          "Each record carries a version number, and an update only applies if the version still matches. If it does not, the user is told the record changed and asked to reload.",
      },
      {
        title: "Recording a payment once",
        problem:
          "A double click or a retry could submit the same payment again.",
        solution:
          "The browser creates a unique key for each payment attempt. The server recognises a repeated key, and a database constraint settles requests that arrive together.",
      },
      {
        title: "Finding the real goal",
        problem:
          "The first design tracked where each contract stood. Midway through, it became clear that management mainly wanted to trace how purchased developer capacity was used.",
        solution:
          "I recorded the change as an architecture decision and reshaped the product around it. Time tracking and a capacity burn-down were added on top of the existing lifecycle.",
      },
      {
        title: "Delete or archive",
        problem:
          "I first shipped a reversible archive as the safer default. The stakeholder wanted vendors to be removed completely.",
        solution:
          "I replaced it the same day with a permanent delete that removes all related records in one transaction. The lesson I logged was to raise judgement calls with the owner earlier.",
      },
    ],
  },

  "theme-engine": {
    tagline:
      "A design reference that AI coding agents can query directly.",
    status: "Deployed, used by engineers' AI agents",
    role: "I built the theme registry, the browsing and customising interface, the REST API and the MCP server, and I deployed it.",
    problem:
      "AI coding assistants can write interfaces quickly, but they need clear design direction. Engineers needed one source of themes and real app references. It had to work for people in a browser and for agents through an API.",
    results: [
      { value: "81", label: "Themes in the registry" },
      { value: "18,000+", label: "Mobile app reference screenshots" },
      { value: "26", label: "Screenshot categories" },
      { value: "3 formats", label: "Per theme: CSS variables, JSON tokens, AI prompt" },
    ],
    architecture: [
      {
        label: "Theme registry",
        detail: "81 theme definitions are kept in one structured registry.",
      },
      {
        label: "Reference library",
        detail:
          "Screenshots live in object storage and are found through a manifest file when requested.",
      },
      {
        label: "REST and MCP",
        detail:
          "The same themes and prompts are available over REST and through an MCP server.",
      },
      {
        label: "AI agent",
        detail:
          "An engineer's coding agent connects to the server and pulls the tokens or prompt it needs.",
      },
      {
        label: "Browser interface",
        detail:
          "People can browse, preview and customise the same themes by hand.",
      },
    ],
    features: [
      {
        title: "MCP server",
        detail:
          "AI agents can fetch themes and prompts directly while they work. Project configuration registers the server automatically for Claude Code sessions.",
      },
      {
        title: "Three export formats",
        detail:
          "Each theme can be exported as CSS variables, JSON tokens or a ready-made prompt. Engineers use whichever fits their project.",
      },
      {
        title: "Theme customiser",
        detail:
          "An engineer can start from any theme, change it and see the result in a live preview. The original theme in the registry stays untouched.",
      },
      {
        title: "Screenshot library",
        detail:
          "More than 18,000 real mobile app screenshots are sorted into 26 categories. They give people and agents concrete examples to work from.",
      },
      {
        title: "3D phone preview",
        detail:
          "Designs can be viewed on a 3D phone model in the browser. The viewer releases its graphics resources when it closes.",
      },
    ],
    challenges: [
      {
        title: "Previews that keep their place",
        problem:
          "Hovering over a colour reset the preview to its first screen. Any new content written to the preview frame forced a full reload.",
        solution:
          "The frame now reloads only when the theme or navigation really changes. Colour changes are applied to the page that is already open.",
      },
      {
        title: "Serving a large image library",
        problem:
          "The reference library was too large to ship with a standard web deployment.",
        solution:
          "I tried several object storage options, then settled on a hosted bucket read through a manifest at request time. The app deploys without carrying the images.",
      },
      {
        title: "Customising the right theme",
        problem:
          "Some themes have their own layout, but they fell back to a generic one in the customiser. The working copy had a new id, so the layout lookup never matched.",
        solution:
          "The customiser now carries the original theme's id alongside the working copy. The preview finds the correct layout and the registry stays protected.",
      },
      {
        title: "Cards visible on first load",
        problem:
          "Some theme cards stayed hidden until the page was reloaded. Visibility was checked before the grid had settled into its final columns.",
        solution:
          "I separated card visibility from the grid's layout timing. Cards now appear on the first load.",
      },
    ],
  },

  "solar-globe": {
    tagline:
      "More than 10,000 solar pump installations on an interactive 3D globe.",
    status: "Internal tool",
    role: "I rebuilt the older map as a database-backed app, including the data import, the globe and the filters.",
    problem:
      "The earlier installations map carried 13.6 MB of data inside the page itself. The source data was split across two Excel files. The rebuild needed a proper database and a clearer way to explore the installations.",
    results: [
      { value: "10,000+", label: "Installations on the globe" },
      { value: "13.6 MB", label: "Of inline page data replaced by a database" },
      { value: "100%", label: "Of installations matched across both sources" },
      { value: "3 filters", label: "Capacity, state and year" },
    ],
    architecture: [
      {
        label: "Source files",
        detail: "Two Excel files hold different parts of each installation's record.",
      },
      {
        label: "Import and match",
        detail:
          "An import pipeline joins both files on a shared key and checks for records without a match.",
      },
      {
        label: "Database",
        detail: "Prisma stores the joined installations in MySQL.",
      },
      {
        label: "3D globe",
        detail:
          "A Next.js app draws each installation on a Mapbox globe, coloured by pump capacity.",
      },
      {
        label: "Filters",
        detail: "Users narrow the view by capacity, state and year.",
      },
    ],
    features: [
      {
        title: "Interactive globe",
        detail:
          "Users can turn and zoom a 3D globe to explore installations. Each one is a point placed at its real coordinates.",
      },
      {
        title: "Colour by capacity",
        detail:
          "Points are coloured by pump horsepower. A legend explains the colours beside the map.",
      },
      {
        title: "Combined filters",
        detail:
          "One panel filters by capacity, state and year. It stays compact, with lists that scroll when they are long.",
      },
      {
        title: "Repeatable data import",
        detail:
          "The import can be run again against a new database. Results were compared row by row after each move.",
      },
    ],
    challenges: [
      {
        title: "Joining two sources",
        problem:
          "Each installation's details were split between two spreadsheets with different row counts. A weak match would leave points with missing information.",
        solution:
          "I joined the files on a key they both share and checked the result. Every installation matched, with no orphan records.",
      },
      {
        title: "Changing databases without data loss",
        problem:
          "The first version used SQLite, which does not suit hosting where the disk is temporary. The data had to move to hosted Postgres, and later to MySQL.",
        solution:
          "I ran the import pipeline again for each new database and compared the data row by row. Nothing was lost in either move.",
      },
      {
        title: "Ready for more states",
        problem:
          "All current installations are in Maharashtra, so the state was a fixed value in the code. That would have blocked data from anywhere else.",
        solution:
          "I made state a real field on every record through a tracked migration. The filter now reads it from the data.",
      },
      {
        title: "Panels on small screens",
        problem:
          "The filter panel and the logo card could overlap on short or narrow screens.",
        solution:
          "I reserved fixed space for the logo card, limited how tall the lists can grow and capped the card's width. The controls stay clear of each other on phones.",
      },
    ],
  },

  "agent-pipeline": {
    tagline:
      "A simple way to run several Claude Code sessions as one coordinated team.",
    status: "Internal workflow tooling, human approval before every deploy",
    role: "I designed the workflow: the roles, the file-based messaging between sessions and the approval step before any deploy.",
    problem:
      "One AI coding session can only do so much at once. Several sessions can work in parallel, but they need shared context and clear ownership. They also need a firm limit on what they may do without a person.",
    results: [
      { value: "3", label: "Workers running in parallel on a build" },
      { value: "2", label: "Internal builds run with it" },
      { value: "1", label: "Human approval gate that cannot be skipped" },
    ],
    architecture: [
      {
        label: "Brief",
        detail: "A setup script adds the shared files to a repo, and a person writes the brief.",
      },
      {
        label: "Lead",
        detail:
          "A lead session running Opus reads the brief, chooses the roles the work needs and writes the first tasks.",
      },
      {
        label: "Workers",
        detail:
          "Sonnet sessions pick up tasks from their own inbox files and work in parallel.",
      },
      {
        label: "Shared files",
        detail:
          "State, a log and open questions live in plain files that every session can read.",
      },
      {
        label: "Human approval",
        detail:
          "The deploy role drafts the commands and stops. Nothing runs until a person approves it.",
      },
    ],
    features: [
      {
        title: "File-based mailboxes",
        detail:
          "Sessions communicate only through plain files: a brief, a roster, a log and one inbox per role. Everything they say to each other can be read by a person.",
      },
      {
        title: "Teams sized to the work",
        detail:
          "The lead decides which roles are needed for each job. A small task does not get a full developer, tester and reviewer team.",
      },
      {
        title: "Questions without stalling",
        detail:
          "Unclear or irreversible decisions go into a questions file for a person to answer. Agents carry on with other queued work in the meantime.",
      },
      {
        title: "Required deploy approval",
        detail:
          "The deploy role is always present and always stops for a clear go-ahead. AI can draft a release, but a person decides whether it happens.",
      },
      {
        title: "Project memory",
        detail:
          "Each project keeps one living document with its architecture rules, a dated engineering log and before-and-after numbers. Any new session, human or AI, starts with full context.",
      },
    ],
    challenges: [
      {
        title: "Dropping unreliable automation",
        problem:
          "An early version opened other sessions and typed into them automatically. There was no reliable way to target the right project's tab, so text could land in the wrong session.",
        solution:
          "I removed that automation. A person now opens each session and pastes one short kickoff line, which is simple and predictable.",
      },
      {
        title: "Coordinating separate sessions",
        problem:
          "Each session has its own context and cannot see what the others are doing.",
        solution:
          "Plain files are the single shared channel, with a clear purpose for each one. Any session can read the current state and log before it acts.",
      },
      {
        title: "Keeping people in control",
        problem:
          "Agents that work on their own can reach decisions that are unclear or hard to undo.",
        solution:
          "Those decisions are sent to a person instead of being guessed. Production deploys always wait for explicit approval, and that step cannot be skipped.",
      },
    ],
  },
};
