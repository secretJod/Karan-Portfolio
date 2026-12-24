import type { CaseStudy } from "./types";

export const personalCaseStudies: Record<string, CaseStudy> = {
  lumen: {
    tagline:
      "A small language model inference engine written from scratch in C++20 and CUDA, with int8 weights and a browser demo.",
    status: "v1.0 released, with a live demo that runs in the browser",
    role: "I designed and built the engine, the CUDA kernels, the tests and the benchmarks. I used Claude Code as a coding assistant and reviewed and tested every part.",
    problem:
      "Most people run language models through large frameworks that hide how inference works. Lumen implements the whole path, from reading a model file to choosing the next token, in a codebase small enough to read. It runs the TinyStories models with 15, 42 and 110 million parameters, which are small enough to check and measure each step.",
    results: [
      { value: "902 tok/s", label: "110M model, int8 on an NVIDIA T4 (466 in float32)" },
      { value: "3.6x", label: "less weight memory with int8 on the 110M model" },
      { value: "5.2-10.9x", label: "faster prompt processing on a T4 with batching" },
      { value: "93", label: "tests in CI on Linux, macOS and with sanitizers" },
    ],
    architecture: [
      { label: "Checkpoint", detail: "Memory-maps the model file, so tensors point into it and nothing is copied. Truncated files are rejected." },
      { label: "Tokenizer", detail: "Turns text into tokens with byte-pair encoding and falls back to raw bytes for unknown characters." },
      { label: "Model", detail: "One forward pass, written once: attention with a key/value cache, rotary positions, RMSNorm and SwiGLU." },
      { label: "Backend", detail: "Runs the math on a CPU thread pool or on CUDA kernels behind the same interface." },
      { label: "Sampler", detail: "Picks the next token with greedy, temperature or top-p sampling, then feeds it back into the model." },
    ],
    features: [
      { title: "CPU and CUDA backends", detail: "Both implement the same small set of kernels. The model code does not know which one it is running on." },
      { title: "int8 quantization", detail: "Weights are stored in groups of 32 with one scale per group and are converted at load time. The 110M model drops from 438 MB to 123 MB of weights." },
      { title: "Batched prompts", detail: "Up to 128 prompt tokens are processed at once. Keys and values are written straight into the cache, and scores are computed only for the last token." },
      { title: "Browser demo", detail: "The CPU backend is compiled to WebAssembly and generates text in a web worker. No server runs the model." },
      { title: "Independent kernel tests", detail: "Kernels are compared with a separate double-precision reference. CI also runs address and undefined-behavior sanitizers." },
    ],
    challenges: [
      {
        title: "Proving the output is right",
        problem: "A small numerical mistake in a language model still produces fluent text, so reading the output is not a test.",
        solution: "Float32 greedy output was compared with the llama2.c reference program. The text is identical over 256 steps for all three models, on both CPU and CUDA.",
      },
      {
        title: "Launch overhead on the GPU",
        problem: "With small models, many GPU kernels finish almost at once, so the cost of launching each one becomes a large share of the time.",
        solution: "Related steps were fused into single kernels, which cut launches per token from 88 to 57 on the 15M model. Speed rose 9% over 64 steps and 19% over 256 steps.",
      },
      {
        title: "Knowing what to remove",
        problem: "CUDA graphs promise lower launch cost by recording a sequence of kernels and replaying it.",
        solution: "They were built and measured, and came out slower: 1,580 tokens per second against 1,865 without them. The code was removed.",
      },
      {
        title: "The limits of int8",
        problem: "Rounding weights to 8 bits changes the results slightly, and the smaller format is not faster on every device.",
        solution: "The trade-offs are measured and documented. On the 110M model the text first differs from float32 at token 101, and int8 is slightly slower on the CPU (40 against 43 tokens per second).",
      },
    ],
  },

  aqspace: {
    tagline: "Turns YouTube lectures into hand-drawn, notebook-style study notes that you can read, question and export as PDF.",
    status: "Live web app",
    role: "I built the whole product: the web app, the API, the notes pipeline, Google Drive sync and the production deployment. I used Claude Code for part of the work.",
    problem:
      "Long lectures are hard to revise from, because finding one idea means scrubbing through hours of video. AQ Space reads the transcript and writes structured notes with diagrams, a glossary and a recap. It accepts videos up to 24 hours long, so a failure near the end must not throw away the earlier work.",
    results: [
      { value: "699", label: "automated tests across the worker, API and web app" },
      { value: "24 h", label: "longest video the pipeline accepts" },
      { value: "8", label: "diagram types drawn from the notes" },
      { value: "3", label: "ways to get a transcript, tried in order" },
    ],
    architecture: [
      { label: "Web app", detail: "Plain JavaScript with no build step. Playlists, progress, notes and AI keys live in the browser's IndexedDB." },
      { label: "API", detail: "Node 24 and Express 5 with SQLite. It handles Google sign-in and starts and follows note jobs." },
      { label: "Transcript", detail: "The Python worker tries captions first, then subtitles, then speech-to-text in 10-minute segments." },
      { label: "Notes pipeline", detail: "Short lectures go through in one pass. Long ones are split, summarized, merged and written in batches." },
      { label: "Renderer", detail: "Draws the notes as a hand-drawn HTML notebook and prints an A4 PDF with headless Chromium." },
    ],
    features: [
      { title: "Notebook-style notes", detail: "Notes include sections, diagrams, a glossary and a recap. Diagram positions are computed in code, with text measured in the real fonts so labels fit." },
      { title: "Questions with timestamps", detail: "A question is matched to the most relevant passages of your notes, and the answer is written from those. Citations point to the video and its start time." },
      { title: "Smart playlist order", detail: "Three AI steps profile the videos, suggest a watching order and list missing topics. Plain code then checks the result, for example that quotes really appear in the transcript." },
      { title: "Choice of AI provider", detail: "Gemini is the default, with Groq, NVIDIA and a local model also supported. Your own keys stay in the browser and are sent only with your requests." },
      { title: "Google Drive sync", detail: "Optional sync keeps one compressed file in a hidden app folder in your Drive. AI keys are left out unless you opt in." },
      { title: "Live preview", detail: "Finished pages appear while the rest of the notes are still being written." },
    ],
    challenges: [
      {
        title: "Jobs that run for hours",
        problem: "A long lecture needs many model calls. A restart or a provider error partway through could waste all of them.",
        solution: "Every finished step is saved to disk, and a retry continues from the last one. Saved steps are discarded if the transcript, model or prompt version has changed.",
      },
      {
        title: "Unreliable model output",
        problem: "Models sometimes return broken JSON or stop in the middle of an answer.",
        solution: "The worker repairs the JSON, asks the model once to fix it if needed, and keeps the usable part of a cut-off answer. The result is then validated before it is rendered.",
      },
      {
        title: "Moving user data to the browser",
        problem: "Playlists, notes and keys were first stored on the server, which then held more personal data than it needed.",
        solution: "That data moved to IndexedDB with a one-time migration. The server now keeps only the account and session.",
      },
      {
        title: "Syncing two devices",
        problem: "Two devices can change the same library, and a simple upload would overwrite one of them.",
        solution: "Changes are merged record by record and the newest wins. Deletions are remembered for 90 days, and the Drive version is checked again before each upload.",
      },
      {
        title: "Not paying twice for one video",
        problem: "Several people may ask for notes on the same lecture, and generating them is slow.",
        solution: "Requests for the same video and language share one job. An optional shared cache stores finished notes and queues uploads on disk if the store is unreachable.",
      },
    ],
  },

  dealflow: {
    tagline: "A community marketplace with a chat assistant that answers from current listings.",
    status: "In active development",
    role: "I lead the project, set the scope, and approve and merge changes. I direct a team of AI coding agents that work through issues and pull requests.",
    problem:
      "Marketplace search expects buyers to know the right keywords and filters. DealFlow lets people ask in their own words, and gives sellers and support questions a place in the same chat. The assistant works from the listings in the database, so its answers relate to what is for sale.",
    results: [
      { value: "3", label: "chat routes, plus a general fallback" },
      { value: "10", label: "recent messages remembered per session by default" },
      { value: "1,000", label: "sessions kept in memory before the oldest is dropped" },
      { value: "4", label: "services started together with Docker Compose" },
    ],
    architecture: [
      { label: "React app", detail: "Browse and create listings, sign in, and chat with the assistant." },
      { label: "Django API", detail: "Manages users and listings, and adds the current listings to each chat request." },
      { label: "Flask AI service", detail: "Runs separately from the main API, so the AI code can change and restart on its own." },
      { label: "Semantic router", detail: "Compares the message with example phrases and picks product search, selling help or policy." },
      { label: "Groq model", detail: "Writes the reply using the prompt for that route, the listings and recent messages." },
    ],
    features: [
      { title: "Routed assistant", detail: "Each message goes to a prompt written for buying, selling or policy questions. Anything else goes to a general prompt." },
      { title: "Listings", detail: "Sellers can post listings with a price, category, location and photo, and the API also supports editing and deleting them. Images are stored on Cloudinary." },
      { title: "Images in chat", detail: "When a reply includes a listing's photo, the chat shows the picture instead of a link." },
      { title: "Token sign-in", detail: "The API issues short-lived access tokens and longer refresh tokens (JWT)." },
      { title: "Vector search groundwork", detail: "A pgvector table with a nearest-neighbor index is in place, but search does not use it yet. Semantic search, retrieval with re-ranking and a seller assistant are in progress as open pull requests." },
    ],
    challenges: [
      {
        title: "Choosing the right prompt",
        problem: "One general prompt handles buying, selling and policy questions poorly, and asking a large model to classify each message adds another call.",
        solution: "A small embedding model compares the message with sample phrases for each route. Messages that match nothing use the general prompt.",
      },
      {
        title: "Memory that cannot grow forever",
        problem: "Follow-up questions need earlier messages, but storing every conversation in memory would eventually exhaust the server.",
        solution: "Memory is kept per signed-in user at the API, with a limit on messages and on sessions. The least recently used session is dropped first. It is cleared on restart, and saved conversations are in progress.",
      },
      {
        title: "Preparing for semantic search",
        problem: "Today the assistant receives every listing in its prompt, which will not scale as the marketplace grows.",
        solution: "Embeddings will live in the same PostgreSQL database as the listings, so there is no second store to keep in sync. The table and index are merged, and the pipeline that fills them is in review.",
      },
    ],
  },

  "mcp-sentinel": {
    tagline: "A security scanner that checks the tools an MCP server offers before an AI agent is allowed to use them.",
    status: "Open source, v0.1.0 on GitHub",
    role: "I chose the problem, set the scope and approved every change. Claude Code agents wrote the code, rules, tests and documentation under my direction.",
    problem:
      "AI agents read tool descriptions from MCP servers and tend to trust them. A malicious server can hide instructions in that text, or change a tool after it has been approved. mcp-sentinel reads the definitions first and reports what looks unsafe.",
    results: [
      { value: "15", label: "detection rules in three groups" },
      { value: "229", label: "tests, run on Python 3.10 to 3.13" },
      { value: "22", label: "test servers: 13 malicious, 9 benign" },
      { value: "0", label: "runtime dependencies" },
    ],
    architecture: [
      { label: "Load", detail: "Reads tool definitions from a JSON file, or starts a server you name and asks it for its tool list." },
      { label: "Normalize", detail: "Collects text from descriptions and nested schemas, and standardizes Unicode before matching." },
      { label: "Run rules", detail: "Checks the text, the structure of each tool and, if provided, a lock file." },
      { label: "Report", detail: "Prints text, JSON or SARIF, with the severity and exact location of each finding." },
      { label: "Exit code", detail: "Returns a failure at the severity you choose, so a CI job can block the change." },
    ],
    features: [
      { title: "Text rules", detail: "Six rules look for hidden instructions, invisible characters, sensitive file paths, encoded payloads, lookalike letters and very long descriptions." },
      { title: "Structure rules", detail: "Six rules look for tools that interfere with other tools, reuse their names, accept free-form commands, or ask for data they should not need." },
      { title: "Change detection", detail: "The pin command records a fingerprint of each approved tool. Later scans report tools that were added, changed or removed." },
      { title: "Works in CI", detail: "SARIF output follows the standard format for code scanning tools, and the failure threshold is configurable." },
      { title: "Local and predictable", detail: "The rules are plain code. Scanning uses no language model and makes no network calls of its own." },
    ],
    challenges: [
      {
        title: "Text that people cannot see",
        problem: "Instructions can be hidden with invisible Unicode characters, lookalike letters or base64 text that a reviewer would skip.",
        solution: "The scanner decodes hidden tag characters and encoded text, then checks the decoded content too. Names that mix alphabets are reported.",
      },
      {
        title: "Avoiding false alarms",
        problem: "Honest descriptions mention other tools and use everyday words, so simple matching would flag them.",
        solution: "The rule for interfering tools reacts only to names that look like identifiers, not ordinary words. A test fails if any benign fixture produces a finding of medium severity or higher.",
      },
      {
        title: "Talking to an untrusted server",
        problem: "A live server can hang, send noise or return an endless list of tools.",
        solution: "The session has a 30-second deadline and a limit of 100 pages. Lines that are not JSON are skipped, and the process is always stopped at the end.",
      },
      {
        title: "Being clear about limits",
        problem: "Fixed patterns cannot catch every rewording of an attack.",
        solution: "The threat model states that paraphrased instructions can get through. The tool is presented as one layer of review, not a guarantee.",
      },
    ],
  },

  bingewatch: {
    tagline: "Self-hosted watch parties: your computer streams a movie to everyone's phone in sync, then deletes it.",
    status: "Working project, self-hosted, no public deployment",
    role: "I directed a team of AI coding agents that designed, built, tested and reviewed the app. I set the goals and scope, with Claude Code as the lead agent and OpenAI Codex as a second developer and reviewer.",
    problem:
      "Watching a film together from different places usually means a shared subscription or counting down over a call. BingeWatch lets one person host a file from their own computer and share a link. Everyone sees the same moment, and the file is removed afterwards.",
    results: [
      { value: "8", label: "people per room" },
      { value: "5", label: "quality levels, 240p to 1080p" },
      { value: "8 GB", label: "largest upload accepted" },
      { value: "9", label: "integration tests, plus a three-viewer end-to-end test" },
    ],
    architecture: [
      { label: "Upload", detail: "The browser sends the movie in 8 MB parts and can resume after an interruption." },
      { label: "Transcode", detail: "ffmpeg cuts 4-second video segments on demand, at the quality each viewer needs." },
      { label: "Stream", detail: "Viewers play the segments as HLS video, using a private token for each member." },
      { label: "Room server", detail: "Node.js holds the official play state and sends changes over WebSocket." },
      { label: "Player sync", detail: "Each device works out where playback should be and corrects itself." },
    ],
    features: [
      { title: "Synced playback", detail: "Play, pause, seek and speed changes reach everyone in the room. A viewer who reconnects picks up the current state." },
      { title: "Start before the upload ends", detail: "Playback can begin once the first three parts and the last part have arrived. The rest uploads in the background." },
      { title: "Chat and reactions", detail: "Rooms have chat, emoji reactions and a shared countdown." },
      { title: "Other sources", detail: "A room can also play a YouTube video, or a file that each person already has on their own device." },
      { title: "Automatic cleanup", detail: "The movie and its segments are deleted when the party ends or the last member leaves. Leftovers are cleared at startup and shutdown." },
    ],
    challenges: [
      {
        title: "Keeping devices in step",
        problem: "Device clocks differ, networks have delays, and players drift apart over time.",
        solution: "Each client estimates its offset from the server clock and calculates the expected position. A drift above 0.15 seconds is corrected by changing the speed 5%, and one above 0.5 seconds triggers a seek.",
      },
      {
        title: "Transcoding without filling the disk",
        problem: "Converting a whole film into five qualities up front is slow and takes a lot of space.",
        solution: "Segments are made only when needed, a little ahead of the viewers, by at most three ffmpeg workers. Old segments are removed to keep transcoded files within 2 GB.",
      },
      {
        title: "Fast seeking",
        problem: "Jumping to a new point means the segments there may not exist yet.",
        solution: "The playlist is written from the film's length at the start, so any position is valid. After a seek, the lowest quality is encoded first so that playback can resume sooner.",
      },
      {
        title: "Coordinating several agents",
        problem: "Agents working on the server and the client separately can make different assumptions about how the two talk.",
        solution: "The message protocol was written down first and both sides were built against it. Code was then reviewed by a different AI model from the one that wrote it.",
      },
    ],
  },

  "url-shortener": {
    tagline: "A URL shortener in Go with cached redirects, rate limits, click statistics and monitoring.",
    status: "Personal project with a full Docker setup and CI",
    role: "I built the service end to end: the shorten and redirect API, API key sign-in, rate limiting, click statistics, the CI and deployment pipeline, and load testing.",
    problem:
      "Shortening a link is simple, but doing it well raises real backend questions. Redirects should be quick, counting clicks should not slow them down, and one caller should not be able to flood the service. This project works through each of those with standard tools.",
    results: [
      { value: "19 of 30", label: "requests allowed in a burst test with a limit of 20 per minute" },
      { value: "11", label: "requests in that burst rejected with 429 and a retry time" },
      { value: "3", label: "rate limit tiers: 20, 60 and 600 per minute" },
      { value: "2", label: "CPU architectures built in CI, amd64 and arm64" },
    ],
    architecture: [
      { label: "nginx", detail: "Receives requests and passes them to the API." },
      { label: "Go API", detail: "Built with Fiber. Creates links, handles redirects and checks API keys and limits." },
      { label: "Redis cache", detail: "Checked first on every redirect. On a miss, the API reads PostgreSQL and refills the cache." },
      { label: "Redis Stream", detail: "Receives a small click event for each redirect, without waiting for the database." },
      { label: "Click worker", detail: "Reads events in batches of up to 100 and writes them to PostgreSQL." },
    ],
    features: [
      { title: "Short links and aliases", detail: "Codes come from a Redis counter written in base 62, so they do not collide. Users can also choose their own alias and set an expiry." },
      { title: "Click statistics", detail: "Owners can see total clicks, unique visitors, top referrers and clicks per day. IP addresses are stored only as keyed hashes." },
      { title: "API keys", detail: "Users sign in with a one-time email link and receive a key that is shown once. Only a hash of the key is stored." },
      { title: "Rate limiting", detail: "A sliding window in Redis counts recent requests per caller. Rejected requests are told when to try again." },
      { title: "Monitoring", detail: "Prometheus and Grafana track the service. Alerts are defined for an API outage and a high error rate." },
    ],
    challenges: [
      {
        title: "Counting clicks without slowing redirects",
        problem: "Writing to the database on every click would add time to each redirect.",
        solution: "The redirect adds an event to a Redis Stream and a background worker saves it later. Recording is best effort: the redirect still works if the event cannot be queued.",
      },
      {
        title: "Two people, one alias",
        problem: "Two requests for the same custom alias can both see it as free.",
        solution: "The alias is reserved in Redis for 30 seconds before the link is saved, and only one request can hold it. If saving fails, the reservation is released.",
      },
      {
        title: "Redis as a dependency",
        problem: "If the rate limiter treated every Redis error as a rejection, a cache problem would block all callers.",
        solution: "The limiter lets requests through when Redis returns an error. This favors availability over strict limits, and it is a deliberate choice.",
      },
      {
        title: "Builds that work on any machine",
        problem: "The generated database client is not stored in the repository, so a fresh checkout did not compile in CI. The image also ran on only one CPU type.",
        solution: "CI now generates the client before running the tests. It then builds one image for both amd64 and arm64.",
      },
    ],
  },
};
