import type { Template, Scene, GrammarPattern, BackgroundType } from '../types'
import { nanoid } from '../lib/nanoid'

export const templates: Template[] = [
  {
    id: 'flashcard',
    label: 'Flashcard',
    description: 'Pattern on front, meaning on back. Clean and memorable.',
    icon: '🃏',
    previewColor: 'from-blue-600 to-indigo-800',
    sceneCount: 2,
    totalDurationMs: 6000,
  },
  {
    id: 'sentence-breakdown',
    label: 'Sentence Breakdown',
    description: 'Full sentence with animated grammar highlight and translation.',
    icon: '🔍',
    previewColor: 'from-purple-600 to-pink-800',
    sceneCount: 3,
    totalDurationMs: 9000,
  },
  {
    id: 'fill-in-blank',
    label: 'Fill in the Blank',
    description: 'Question scene then reveal — great for active recall.',
    icon: '✏️',
    previewColor: 'from-green-600 to-teal-800',
    sceneCount: 2,
    totalDurationMs: 8000,
  },
  {
    id: 'example-showcase',
    label: 'Example Showcase',
    description: 'Two example sentences with English, stacked and animated.',
    icon: '📖',
    previewColor: 'from-orange-600 to-red-800',
    sceneCount: 4,
    totalDurationMs: 12000,
  },
  {
    id: 'pattern-drill',
    label: 'Pattern Drill',
    description: 'Formation rule → rapid example → English. Drill format.',
    icon: '⚡',
    previewColor: 'from-yellow-500 to-orange-700',
    sceneCount: 3,
    totalDurationMs: 8000,
  },
  {
    id: 'comparison',
    label: 'Comparison',
    description: 'Side-by-side of two similar grammar points.',
    icon: '⚖️',
    previewColor: 'from-cyan-600 to-blue-800',
    sceneCount: 3,
    totalDurationMs: 10000,
  },
]

const BG_DARK: BackgroundType = { type: 'gradient', from: '#0f172a', to: '#1e293b', angle: 135 }
const BG_ACCENT: BackgroundType = { type: 'gradient', from: '#1e0a1a', to: '#0f172a', angle: 160 }

export function buildScenesFromTemplate(
  templateId: string,
  grammar: GrammarPattern,
): Scene[] {
  switch (templateId) {
    case 'flashcard':
      return buildFlashcard(grammar)
    case 'sentence-breakdown':
      return buildSentenceBreakdown(grammar)
    case 'fill-in-blank':
      return buildFillInBlank(grammar)
    case 'example-showcase':
      return buildExampleShowcase(grammar)
    case 'pattern-drill':
      return buildPatternDrill(grammar)
    case 'comparison':
      return buildComparison(grammar)
    default:
      return buildFlashcard(grammar)
  }
}

function buildFlashcard(g: GrammarPattern): Scene[] {
  return [
    {
      id: nanoid(),
      label: 'Front',
      durationMs: 3000,
      background: BG_ACCENT,
      transition: { type: 'fade', duration: 300 },
      layers: [
        {
          id: nanoid(), type: 'text', content: 'N1 Grammar', x: 0.5, y: 0.15,
          width: 0.8, fontSize: 18, fontFamily: 'sans', color: '#e11d48',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 400 },
          startMs: 0, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.pattern, x: 0.5, y: 0.45,
          width: 0.85, fontSize: 52, fontFamily: 'jp', color: '#f8fafc',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'slideUp', duration: 500 },
          startMs: 200, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.reading, x: 0.5, y: 0.62,
          width: 0.85, fontSize: 22, fontFamily: 'jp', color: '#94a3b8',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 400 },
          startMs: 500, endMs: -1,
        },
      ],
    },
    {
      id: nanoid(),
      label: 'Back',
      durationMs: 3000,
      background: BG_DARK,
      transition: { type: 'cut' },
      layers: [
        {
          id: nanoid(), type: 'text', content: g.pattern, x: 0.5, y: 0.2,
          width: 0.85, fontSize: 36, fontFamily: 'jp', color: '#e11d48',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 300 },
          startMs: 0, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.meaning, x: 0.5, y: 0.45,
          width: 0.85, fontSize: 28, fontFamily: 'sans', color: '#f8fafc',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'slideUp', duration: 500 },
          startMs: 300, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.formation, x: 0.5, y: 0.65,
          width: 0.85, fontSize: 16, fontFamily: 'mono', color: '#64748b',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 400 },
          startMs: 700, endMs: -1,
        },
      ],
    },
  ]
}

function buildSentenceBreakdown(g: GrammarPattern): Scene[] {
  const ex = g.examples[0]
  return [
    {
      id: nanoid(), label: 'Pattern', durationMs: 2500, background: BG_ACCENT,
      transition: { type: 'fade', duration: 300 },
      layers: [
        {
          id: nanoid(), type: 'text', content: 'Sentence Breakdown', x: 0.5, y: 0.15,
          width: 0.8, fontSize: 16, fontFamily: 'sans', color: '#e11d48',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 300 }, startMs: 0, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.pattern, x: 0.5, y: 0.45,
          width: 0.85, fontSize: 48, fontFamily: 'jp', color: '#f8fafc',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'slideUp', duration: 500 }, startMs: 200, endMs: -1,
        },
      ],
    },
    {
      id: nanoid(), label: 'Japanese', durationMs: 3500, background: BG_DARK,
      transition: { type: 'slide', direction: 'left', duration: 350 },
      layers: [
        {
          id: nanoid(), type: 'text', content: ex.japanese, x: 0.5, y: 0.4,
          width: 0.85, fontSize: 26, fontFamily: 'jp', color: '#f8fafc',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'typewriter', duration: 1500 }, startMs: 200, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: ex.highlight, x: 0.5, y: 0.58,
          width: 0.85, fontSize: 20, fontFamily: 'jp', color: '#e11d48',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 400 }, startMs: 1800, endMs: -1,
        },
      ],
    },
    {
      id: nanoid(), label: 'English', durationMs: 3000, background: BG_DARK,
      transition: { type: 'fade', duration: 300 },
      layers: [
        {
          id: nanoid(), type: 'text', content: ex.japanese, x: 0.5, y: 0.3,
          width: 0.85, fontSize: 22, fontFamily: 'jp', color: '#475569',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'none' }, startMs: 0, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: ex.english, x: 0.5, y: 0.55,
          width: 0.85, fontSize: 24, fontFamily: 'sans', color: '#f8fafc',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'slideUp', duration: 500 }, startMs: 300, endMs: -1,
        },
      ],
    },
  ]
}

function buildFillInBlank(g: GrammarPattern): Scene[] {
  const ex = g.examples[0]
  const blanked = ex.japanese.replace(ex.highlight, '＿＿＿')
  return [
    {
      id: nanoid(), label: 'Question', durationMs: 4000, background: BG_DARK,
      transition: { type: 'fade', duration: 300 },
      layers: [
        {
          id: nanoid(), type: 'text', content: '空欄を埋めてください', x: 0.5, y: 0.15,
          width: 0.85, fontSize: 18, fontFamily: 'jp', color: '#64748b',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 300 }, startMs: 0, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: blanked, x: 0.5, y: 0.45,
          width: 0.85, fontSize: 26, fontFamily: 'jp', color: '#f8fafc',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'slideUp', duration: 500 }, startMs: 300, endMs: -1,
        },
      ],
    },
    {
      id: nanoid(), label: 'Answer', durationMs: 4000, background: BG_ACCENT,
      transition: { type: 'fade', duration: 400 },
      layers: [
        {
          id: nanoid(), type: 'text', content: '答え', x: 0.5, y: 0.15,
          width: 0.85, fontSize: 18, fontFamily: 'jp', color: '#e11d48',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 300 }, startMs: 0, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.pattern, x: 0.5, y: 0.38,
          width: 0.85, fontSize: 42, fontFamily: 'jp', color: '#f8fafc',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'bounce', duration: 600 }, startMs: 200, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: ex.japanese, x: 0.5, y: 0.62,
          width: 0.85, fontSize: 20, fontFamily: 'jp', color: '#94a3b8',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 400 }, startMs: 600, endMs: -1,
        },
      ],
    },
  ]
}

function buildExampleShowcase(g: GrammarPattern): Scene[] {
  return [
    {
      id: nanoid(), label: 'Title', durationMs: 2000, background: BG_ACCENT,
      transition: { type: 'fade', duration: 300 },
      layers: [
        {
          id: nanoid(), type: 'text', content: g.pattern, x: 0.5, y: 0.45,
          width: 0.85, fontSize: 48, fontFamily: 'jp', color: '#f8fafc',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'slideUp', duration: 500 }, startMs: 200, endMs: -1,
        },
      ],
    },
    ...g.examples.flatMap((ex, i): Scene[] => [
      {
        id: nanoid(), label: `Example ${i + 1}`, durationMs: 4000, background: BG_DARK,
        transition: { type: 'slide', direction: 'left', duration: 350 },
        layers: [
          {
            id: nanoid(), type: 'text', content: `例文 ${i + 1}`, x: 0.5, y: 0.18,
            width: 0.85, fontSize: 16, fontFamily: 'jp', color: '#e11d48',
            fontWeight: 'bold', align: 'center', opacity: 1,
            animation: { type: 'fadeIn', duration: 300 }, startMs: 0, endMs: -1,
          },
          {
            id: nanoid(), type: 'text', content: ex.japanese, x: 0.5, y: 0.4,
            width: 0.85, fontSize: 22, fontFamily: 'jp', color: '#f8fafc',
            fontWeight: 'normal', align: 'center', opacity: 1,
            animation: { type: 'typewriter', duration: 1500 }, startMs: 300, endMs: -1,
          },
          {
            id: nanoid(), type: 'text', content: ex.english, x: 0.5, y: 0.62,
            width: 0.85, fontSize: 18, fontFamily: 'sans', color: '#94a3b8',
            fontWeight: 'normal', align: 'center', opacity: 1,
            animation: { type: 'fadeIn', duration: 400 }, startMs: 1800, endMs: -1,
          },
        ],
      },
    ]),
  ]
}

function buildPatternDrill(g: GrammarPattern): Scene[] {
  const ex = g.examples[0]
  return [
    {
      id: nanoid(), label: 'Formation', durationMs: 3000, background: BG_DARK,
      transition: { type: 'cut' },
      layers: [
        {
          id: nanoid(), type: 'text', content: '接続 / Formation', x: 0.5, y: 0.15,
          width: 0.85, fontSize: 16, fontFamily: 'sans', color: '#64748b',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 300 }, startMs: 0, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.formation, x: 0.5, y: 0.42,
          width: 0.85, fontSize: 22, fontFamily: 'mono', color: '#e11d48',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'typewriter', duration: 1000 }, startMs: 300, endMs: -1,
        },
      ],
    },
    {
      id: nanoid(), label: 'Example', durationMs: 3000, background: BG_DARK,
      transition: { type: 'slide', direction: 'left', duration: 300 },
      layers: [
        {
          id: nanoid(), type: 'text', content: ex.japanese, x: 0.5, y: 0.4,
          width: 0.85, fontSize: 24, fontFamily: 'jp', color: '#f8fafc',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'slideUp', duration: 500 }, startMs: 200, endMs: -1,
        },
      ],
    },
    {
      id: nanoid(), label: 'English', durationMs: 2000, background: BG_ACCENT,
      transition: { type: 'fade', duration: 300 },
      layers: [
        {
          id: nanoid(), type: 'text', content: ex.english, x: 0.5, y: 0.45,
          width: 0.85, fontSize: 24, fontFamily: 'sans', color: '#f8fafc',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'slideUp', duration: 400 }, startMs: 200, endMs: -1,
        },
      ],
    },
  ]
}

function buildComparison(g: GrammarPattern): Scene[] {
  return [
    {
      id: nanoid(), label: 'Focus', durationMs: 2500, background: BG_ACCENT,
      transition: { type: 'fade', duration: 300 },
      layers: [
        {
          id: nanoid(), type: 'text', content: 'Today\'s Pattern', x: 0.5, y: 0.15,
          width: 0.85, fontSize: 16, fontFamily: 'sans', color: '#64748b',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 300 }, startMs: 0, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.pattern, x: 0.5, y: 0.42,
          width: 0.85, fontSize: 48, fontFamily: 'jp', color: '#f8fafc',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'slideUp', duration: 500 }, startMs: 200, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.meaning, x: 0.5, y: 0.65,
          width: 0.85, fontSize: 20, fontFamily: 'sans', color: '#94a3b8',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 400 }, startMs: 600, endMs: -1,
        },
      ],
    },
    {
      id: nanoid(), label: 'Notes', durationMs: 4000, background: BG_DARK,
      transition: { type: 'slide', direction: 'left', duration: 350 },
      layers: [
        {
          id: nanoid(), type: 'text', content: '⚠️ Similar patterns:', x: 0.5, y: 0.15,
          width: 0.85, fontSize: 16, fontFamily: 'sans', color: '#f59e0b',
          fontWeight: 'bold', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 300 }, startMs: 0, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.notes ?? 'See notes for nuance differences.',
          x: 0.5, y: 0.45, width: 0.85, fontSize: 20, fontFamily: 'sans', color: '#f8fafc',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'slideUp', duration: 500 }, startMs: 300, endMs: -1,
        },
      ],
    },
    {
      id: nanoid(), label: 'Example', durationMs: 3500, background: BG_DARK,
      transition: { type: 'fade', duration: 300 },
      layers: [
        {
          id: nanoid(), type: 'text', content: g.examples[0].japanese, x: 0.5, y: 0.38,
          width: 0.85, fontSize: 22, fontFamily: 'jp', color: '#f8fafc',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'typewriter', duration: 1500 }, startMs: 200, endMs: -1,
        },
        {
          id: nanoid(), type: 'text', content: g.examples[0].english, x: 0.5, y: 0.6,
          width: 0.85, fontSize: 18, fontFamily: 'sans', color: '#94a3b8',
          fontWeight: 'normal', align: 'center', opacity: 1,
          animation: { type: 'fadeIn', duration: 400 }, startMs: 1800, endMs: -1,
        },
      ],
    },
  ]
}
