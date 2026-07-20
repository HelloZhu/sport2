import type { Scenario, HowToGuide } from '../types'

export const scenarios: Scenario[] = [
  {
    id: 'coding',
    title: 'Coding',
    headline: 'Best AI for Coding',
    description:
      'Compare AI coding assistants for writing, debugging, and explaining code. See which tool handles your programming task best.',
    icon: '💻',
    gradient: 'from-violet-500 to-purple-700',
    searchVolume: '2.4M+ monthly searches',
    toolIds: ['cursor', 'chatgpt', 'github-copilot', 'claude'],
    samplePrompt: 'Write a Python function that checks if a string is a palindrome, with error handling and docstring.',
    howToSlug: 'ai-coding-guide',
    seoKeywords:
      'best ai for coding, best ai coding assistant, ai code generator, cursor vs copilot, chatgpt for programming',
    faqs: [
      {
        question: 'What is the best AI for coding in 2026?',
        answer:
          'Cursor and ChatGPT are top choices for in-editor and conversational coding respectively. GitHub Copilot excels at inline autocomplete. Claude is strong for code explanation and refactoring. The best choice depends on whether you need inline suggestions (Cursor/Copilot) or conversational help (ChatGPT/Claude).',
      },
      {
        question: 'Is ChatGPT good for programming?',
        answer:
          'Yes. ChatGPT is strong at writing functions, explaining errors, and converting code between languages. It works best when you provide clear requirements, language, and edge cases. Use our live compare tool to test it against other AI coding assistants.',
      },
      {
        question: 'Cursor vs GitHub Copilot — which is better?',
        answer:
          'Cursor offers deeper codebase awareness and multi-model support in a full AI editor. GitHub Copilot provides faster inline autocomplete inside existing IDEs. Cursor is better for complex projects; Copilot is better for quick completions in VS Code or JetBrains.',
      },
      {
        question: 'Can AI write production-ready code?',
        answer:
          'AI can generate solid first drafts, but you should always review, test, and understand the code before shipping. Use AI for boilerplate, tests, and refactoring — not as a replacement for code review and engineering judgment.',
      },
    ],
  },
  {
    id: 'writing',
    title: 'Writing',
    headline: 'Best AI for Writing',
    description:
      'Find the best AI writing tools for essays, emails, blog posts, and creative content. Compare tone, clarity, and style.',
    icon: '✍️',
    gradient: 'from-blue-500 to-cyan-600',
    searchVolume: '1.8M+ monthly searches',
    toolIds: ['claude', 'chatgpt', 'grammarly', 'jasper'],
    samplePrompt: 'Write a professional email declining a meeting politely but firmly, keeping it under 100 words.',
    howToSlug: 'ai-writing-guide',
    seoKeywords:
      'best ai for writing, ai writing assistant, ai essay writer, claude vs chatgpt writing, grammarly ai',
    faqs: [
      {
        question: 'What is the best AI for writing?',
        answer:
          'Claude is widely regarded for natural, human-like prose. ChatGPT is versatile for all writing types. Grammarly is best for grammar and tone polish. Jasper targets marketing copy. Test all four with the same prompt using our side-by-side compare tool.',
      },
      {
        question: 'Can AI write essays without being detected?',
        answer:
          'We do not recommend using AI to bypass academic integrity policies. AI is best used as a brainstorming and editing assistant. Always add your own analysis, examples, and voice to any AI-generated draft.',
      },
      {
        question: 'Claude vs ChatGPT for writing — which wins?',
        answer:
          'Claude tends to produce more natural, nuanced prose with better long-form coherence. ChatGPT is faster and more versatile across tasks. For emails and short content, both perform well. For essays and reports, Claude often has an edge.',
      },
      {
        question: 'Is Grammarly better than ChatGPT for writing?',
        answer:
          'They serve different purposes. Grammarly excels at real-time grammar, tone, and clarity fixes. ChatGPT generates content from scratch. Many writers use ChatGPT for drafts and Grammarly for final polish.',
      },
    ],
  },
  {
    id: 'math',
    title: 'Math',
    headline: 'Best AI for Math',
    description:
      'Test AI math solvers side by side. Compare step-by-step explanations, accuracy, and how well they teach concepts.',
    icon: '🔢',
    gradient: 'from-emerald-500 to-teal-600',
    searchVolume: '1.2M+ monthly searches',
    toolIds: ['wolfram', 'chatgpt', 'photomath', 'symbolab'],
    samplePrompt: 'Solve: Find the derivative of f(x) = 3x² + 2x - 5. Show each step clearly.',
    howToSlug: 'ai-math-guide',
    seoKeywords:
      'best ai for math, ai math solver, ai homework help math, wolfram alpha vs chatgpt, photomath alternative',
    faqs: [
      {
        question: 'What is the best AI for math homework?',
        answer:
          'Wolfram Alpha is best for symbolic math and step-by-step calculus. Photomath excels at scanning handwritten problems. ChatGPT explains concepts clearly in plain language. Symbolab offers detailed solutions for algebra through calculus.',
      },
      {
        question: 'Can ChatGPT solve calculus problems?',
        answer:
          'Yes, ChatGPT can solve most calculus, algebra, and statistics problems with clear explanations. For complex symbolic math, Wolfram Alpha is more reliable. Always verify answers and focus on understanding the steps, not just the final result.',
      },
      {
        question: 'Is Wolfram Alpha better than Photomath?',
        answer:
          'Wolfram Alpha handles advanced symbolic math, graphing, and scientific computations. Photomath is better for quickly scanning textbook problems with a phone camera. Use Wolfram for university-level math; Photomath for K-12 and quick checks.',
      },
      {
        question: 'How do I use AI to learn math, not just get answers?',
        answer:
          'Always ask for step-by-step explanations. After getting a solution, ask "explain why this step works" or "give me a similar practice problem." Use our compare tool to see which AI explains concepts most clearly for your learning style.',
      },
    ],
  },
  {
    id: 'image',
    title: 'Image',
    headline: 'Best AI for Image Generation',
    hidden: true,
    description:
      'Compare AI image generators for quality, style, and prompt accuracy. Find the right tool for your creative project.',
    icon: '🎨',
    gradient: 'from-pink-500 to-rose-600',
    searchVolume: '3.1M+ monthly searches',
    toolIds: ['midjourney', 'dalle', 'ideogram', 'gemini'],
    samplePrompt: 'A minimalist product photo of wireless earbuds on a marble surface, soft natural lighting, e-commerce style.',
    howToSlug: 'ai-image-guide',
    seoKeywords:
      'best ai for image generation, ai image generator, midjourney vs dalle, best ai art generator, ai product photo generator',
    faqs: [
      {
        question: 'What is the best AI for image generation in 2026?',
        answer:
          'Midjourney leads in artistic quality and aesthetics. DALL·E 3 excels at following complex prompts accurately. Ideogram is best when you need text rendered inside images. Google Gemini (Imagen) offers fast, free-tier generation for everyday use.',
      },
      {
        question: 'Midjourney vs DALL·E — which is better?',
        answer:
          'Midjourney produces more visually stunning, artistic images. DALL·E 3 follows prompts more literally and integrates with ChatGPT. Choose Midjourney for art and aesthetics; DALL·E for precise, prompt-accurate images.',
      },
      {
        question: 'Can AI generate product photos for e-commerce?',
        answer:
          'Yes. AI tools like DALL·E, Ideogram, and Midjourney can create product mockups, lifestyle shots, and background replacements. For best results, specify lighting, background, and camera angle in your prompt. Test multiple tools with our live compare feature.',
      },
      {
        question: 'Is there a free AI image generator?',
        answer:
          'Yes. Ideogram offers free daily credits. Google Gemini includes free image generation. DALL·E has limited free access via ChatGPT. Midjourney requires a paid subscription but offers the highest artistic quality.',
      },
    ],
  },
]

export const howToGuides: HowToGuide[] = [
  {
    slug: 'ai-coding-guide',
    scenarioId: 'coding',
    title: 'How to Use AI for Coding in 5 Steps',
    subtitle: 'From zero to shipping code with AI assistance',
    steps: [
      {
        title: 'Define your task clearly',
        body: 'Instead of "help me code," specify the language, input/output, and edge cases. Example: "Python function, takes a list of integers, returns the two numbers that sum to target."',
      },
      {
        title: 'Pick the right tool',
        body: 'Use Cursor or Copilot for in-editor work. Use ChatGPT or Claude for architecture decisions, debugging, and explanations.',
      },
      {
        title: 'Iterate with follow-ups',
        body: 'Ask AI to add tests, handle edge cases, or refactor. "Add unit tests" and "Make this more readable" are high-value follow-ups.',
      },
      {
        title: 'Review and understand',
        body: 'Never paste code you don\'t understand. Ask "explain this line by line" before committing to your codebase.',
      },
      {
        title: 'Use live comparison',
        body: 'Run the same prompt on multiple AI tools using our compare feature. Different models excel at different languages and tasks.',
      },
    ],
    tips: [
      'Start with a small, testable function before asking for entire apps',
      'Include your error messages when debugging — AI needs context',
      'Use .cursorrules or system prompts to enforce your code style',
    ],
  },
  {
    slug: 'ai-writing-guide',
    scenarioId: 'writing',
    title: 'How to Use AI for Writing in 5 Steps',
    subtitle: 'Write better, faster — without sounding robotic',
    steps: [
      {
        title: 'Set the context',
        body: 'Tell AI who you are, who the audience is, and the desired tone. "Write as a startup founder to investors, confident but not arrogant."',
      },
      {
        title: 'Provide structure',
        body: 'Outline sections before generating. AI writes better when you give headings: intro, 3 key points, call to action.',
      },
      {
        title: 'Generate and refine',
        body: 'Get a first draft, then ask for specific edits: "Make it shorter," "More casual," or "Add a statistic in paragraph 2."',
      },
      {
        title: 'Add your voice',
        body: 'Replace generic phrases with your own examples and opinions. AI gives you 80% — your personal touch is the final 20%.',
      },
      {
        title: 'Compare tools for your style',
        body: 'Claude tends toward natural prose. Grammarly excels at polish. Jasper is built for marketing. Test all three with the same brief.',
      },
    ],
    tips: [
      'Use "write in the style of [publication]" for tone matching',
      'Ask AI to critique its own draft — "What\'s weak about this?"',
      'For emails, specify word count limits upfront',
    ],
  },
  {
    slug: 'ai-math-guide',
    scenarioId: 'math',
    title: 'How to Use AI for Math in 5 Steps',
    subtitle: 'Learn concepts, not just answers',
    steps: [
      {
        title: 'State the problem precisely',
        body: 'Include the full equation, any constraints, and what you\'ve tried. LaTeX or plain text both work.',
      },
      {
        title: 'Ask for step-by-step',
        body: 'Always request "show each step" and "explain why." This turns AI from an answer machine into a tutor.',
      },
      {
        title: 'Verify the answer',
        body: 'Plug the result back in. Ask a second AI tool the same question — if answers differ, dig into why.',
      },
      {
        title: 'Practice similar problems',
        body: 'Ask "give me 3 similar problems with increasing difficulty" to reinforce learning.',
      },
      {
        title: 'Use specialized tools',
        body: 'Wolfram Alpha and Symbolab excel at symbolic math. ChatGPT is better for word problems and explanations.',
      },
    ],
    tips: [
      'For homework, focus on understanding steps — professors test process, not just answers',
      'Screenshot handwritten work and ask AI to check your steps',
      'Use our compare tool to see which AI explains concepts most clearly for you',
    ],
  },
  {
    slug: 'ai-image-guide',
    scenarioId: 'image',
    title: 'How to Use AI for Image Generation in 5 Steps',
    subtitle: 'From prompt to polished visuals',
    steps: [
      {
        title: 'Describe the subject',
        body: 'Start with what you want: "a golden retriever puppy sitting on grass." Be specific about the main subject first.',
      },
      {
        title: 'Add style and mood',
        body: 'Layer in aesthetics: "watercolor style, soft pastel colors, dreamy atmosphere" or "product photography, white background, studio lighting."',
      },
      {
        title: 'Specify composition',
        body: 'Include camera angle, framing, and details: "close-up, shallow depth of field, 4K, centered composition."',
      },
      {
        title: 'Iterate with variations',
        body: 'Generate multiple versions. Change one element at a time — lighting, color palette, or style — to see what works.',
      },
      {
        title: 'Pick the right generator',
        body: 'Midjourney for artistic work. DALL·E for prompt accuracy. Ideogram when you need text in images. Compare all three here.',
      },
    ],
    tips: [
      'Negative prompts help: "no blur, no watermark, no extra fingers"',
      'Reference a style: "in the style of Studio Ghibli" or "Apple product photography"',
      'For e-commerce, specify "clean background" and "professional lighting"',
    ],
  },
]

export function getScenario(id: string) {
  const scenario = scenarios.find((s) => s.id === id)
  return scenario?.hidden ? undefined : scenario
}

export function getHowTo(slug: string) {
  const guide = howToGuides.find((g) => g.slug === slug)
  if (!guide) return undefined
  const scenario = scenarios.find((s) => s.id === guide.scenarioId)
  return scenario?.hidden ? undefined : guide
}

export const visibleScenarios = scenarios.filter((s) => !s.hidden)
