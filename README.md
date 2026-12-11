# YAP60

**One random topic. One minute. Just keep talking.**

YAP60 is a small web app for practising impromptu speaking. Pick a category (or let the roulette pick for you), get a topic, hit begin and talk for 60 seconds. Your take is recorded in the browser so you can play it back or download it. No account, no scoring, no pressure.

**Live:** [yapp60.vercel.app](https://yapp60.vercel.app)

---

## Features

- **Five topic categories:** Work & Ambition, Weird & Imaginative, Taarak Mehta, Marvel & Pop-Culture, and Desi Parents Ka Metaverse, with 100+ prompts in total.
- **Random topic roulette:** a slot-machine style picker with sound, for when you can't decide.
- **60-second speaking timer:** pause, resume and restart. The timer counts against timestamps, so it doesn't drift.
- **In-browser voice recording:** the recorder uses `MediaRecorder` and shows a live waveform from the Web Audio API. It handles denied or unsupported microphones.
- **Playback and WAV download:** listen back on the completion screen, or download your take as a `.wav`.
- **Sound toggle:** a global mute setting that every cue (ticking clock, roulette, completion) follows. It is saved in `localStorage`, so it persists between visits.
- **Accessible and responsive:** layouts for desktop, tablet and mobile, visible focus states, ARIA labels, and support for `prefers-reduced-motion`.

## How it works

```
Cover  →  Pick a lane (category)  →  Choose a topic  →  Topic reveal  →  Speak for 60s  →  Done
  /          /flow                 /flow/:cat/topics   …/:topic/reveal   …/:topic/session  …/:topic/completion
```

From the completion screen you can try the same topic again or move on to a new one.

## Tech stack

| Area      | Tools                                                     |
| --------- | --------------------------------------------------------- |
| Framework | React 19, TypeScript                                      |
| Build     | Vite                                                      |
| Routing   | React Router                                              |
| Styling   | Tailwind CSS v4                                           |
| Icons     | lucide-react                                              |
| Fonts     | Inter Variable, Roboto Mono Variable (via Fontsource)     |
| Audio     | MediaRecorder, Web Audio API                              |
| Linting   | Oxlint                                                    |
| Hosting   | Vercel (SPA rewrites in `vercel.json`)                    |

## Getting started

You need Node.js 20 or later and npm.

```bash
git clone https://github.com/kkedia803/YAP60.git
```

```bash
cd YAP60
```

```bash
npm install
```

```bash
npm run dev
```

Then open the local URL that Vite prints (usually `http://localhost:5173`).

> Microphone access needs a secure context. `localhost` works; on any other host, serve over HTTPS.

### Scripts

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR        |
| `npm run build`   | Type-check and build to `dist/`           |
| `npm run preview` | Serve the production build locally        |
| `npm run lint`    | Lint the project with Oxlint              |

## Project structure

```
src/
├── app/            App shell and routes
├── pages/          Cover, FlowHome, TopicSelection, TopicReveal, Session, Completion
├── components/
│   ├── home/       Hero prompt card, "How it works", timer digits
│   ├── topic/      Topic cards, carousel, random roulette
│   ├── session/    Voice recorder and waveform
│   ├── layout/     Screen frame
│   └── ui/         Buttons, category cards, sound toggle, wordmark
├── context/        Sound (mute) provider
├── hooks/          useTimestampCountdown, useSound, useAudioCue
├── data/           Categories and topic banks
├── lib/            Helpers (class names, slot machine sound)
├── utils/          Converting recordings to WAV
└── types/
public/
├── icons/          Favicons and web app manifest
└── sounds/         Bundled audio cues (see public/sounds/README.md)
```

## Adding topics

Topics live in [`src/data/topicBanks.ts`](src/data/topicBanks.ts). To add a prompt, append a string to the `topics` array of a category. To add a category:

1. Add an entry to [`src/data/categories.ts`](src/data/categories.ts) with an `id`, number, label and colour.
2. Add a matching `topicBanks` entry under the same `id`.

## Design

The UI uses an editorial, brutalist style: a cream background, solid black borders, hard offset shadows, and flat accent colours (cyan, lime, purple, pink, marigold, coral and mint). It avoids gradients and glassmorphism. Colour tokens are defined in [`src/index.css`](src/index.css).

## Privacy

Recordings never leave your device. Audio is captured and kept in browser memory only, and it is gone when you leave the session unless you download it.

## Credits

- `clock-ticking.ogg`: "Clock ticking.ogg" by natalie, from PDSounds via Wikimedia Commons (public domain).
