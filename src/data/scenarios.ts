import type { Scenario, HowToGuide } from '../types'

export const scenarios: Scenario[] = [
  {
    id: 'coding',
    title: 'Coding',
    headline: 'Best AI for Coding',
    description:
      'We tested the main coding assistants on real tasks: writing functions, fixing bugs, and explaining stack traces. Here is how Cursor, ChatGPT, Copilot, and Claude compare.',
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
          'It depends on how you work. Cursor is hard to beat when you want AI inside your editor with full project context. ChatGPT is still my go-to for one-off questions and debugging sessions in a chat window. Copilot is fastest for inline completions. Claude is useful when you need a careful explanation or a refactor that reads cleanly.',
      },
      {
        question: 'Is ChatGPT good for programming?',
        answer:
          'Yes, for most everyday coding. It writes functions, explains errors, and converts between languages without much hand-holding. Give it the language, expected input/output, and any edge cases you care about. If you want to see how it stacks up against other tools, run the same prompt in our live compare.',
      },
      {
        question: 'Cursor vs GitHub Copilot: which is better?',
        answer:
          'Cursor is a full AI editor with deeper codebase awareness and multiple models. Copilot plugs into VS Code or JetBrains and focuses on fast autocomplete. I would pick Cursor for larger projects where context matters, and Copilot when you mostly want suggestions as you type.',
      },
      {
        question: 'Can AI write production-ready code?',
        answer:
          'Sometimes, but treat the output as a first draft. Run your tests, read the diff, and make sure you understand what shipped. AI is great for boilerplate, test stubs, and refactors. It is not a substitute for code review or your own judgment.',
      },
    ],
  },
  {
    id: 'writing',
    title: 'Writing',
    headline: 'Best AI for Writing',
    description:
      'Emails, essays, blog posts, marketing copy: different tools shine at different jobs. We compared Claude, ChatGPT, Grammarly, and Jasper on the same writing prompts.',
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
          'Claude usually sounds the most natural on longer pieces. ChatGPT handles almost anything you throw at it. Grammarly is for fixing grammar and tone in something you already wrote. Jasper is built for marketing teams with brand templates. Run the same brief through all four in our compare tool and see which voice you prefer.',
      },
      {
        question: 'Can AI write essays without being detected?',
        answer:
          'We do not recommend trying to bypass academic integrity rules. AI works better as a brainstorming partner or editor. Add your own examples, arguments, and phrasing. A draft that is entirely machine-generated tends to read flat anyway.',
      },
      {
        question: 'Claude vs ChatGPT for writing: which wins?',
        answer:
          'Claude often wins on long-form coherence and nuance. ChatGPT is quicker and more flexible across formats. For a short email, either is fine. For a report or essay where flow matters, I would start with Claude.',
      },
      {
        question: 'Is Grammarly better than ChatGPT for writing?',
        answer:
          'They do different jobs. Grammarly catches grammar, tone, and clarity issues in real time. ChatGPT generates text from scratch. A common workflow: draft in ChatGPT, polish in Grammarly.',
      },
    ],
  },
  {
    id: 'math',
    title: 'Math',
    headline: 'Best AI for Math',
    description:
      'Some tools solve equations. Others explain why the steps work. We ran the same math problems through Wolfram Alpha, ChatGPT, Photomath, and Symbolab to see which actually helps you learn.',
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
          'Wolfram Alpha is the most reliable for symbolic math and calculus steps. Photomath is fastest when you can photograph a printed problem. ChatGPT explains concepts in plain language, which helps when you are stuck on the "why." Symbolab sits in the middle with detailed algebra-through-calculus walkthroughs.',
      },
      {
        question: 'Can ChatGPT solve calculus problems?',
        answer:
          'Most of the time, yes, including algebra and statistics. For heavy symbolic work, Wolfram Alpha is more dependable. Check the answer yourself and spend time on the steps, not just the final number.',
      },
      {
        question: 'Is Wolfram Alpha better than Photomath?',
        answer:
          'Wolfram handles advanced symbolic math, graphing, and scientific computation. Photomath is built around snapping a photo of a textbook problem on your phone. Use Wolfram for university-level work; Photomath for quick K-12 checks.',
      },
      {
        question: 'How do I use AI to learn math, not just get answers?',
        answer:
          'Ask for step-by-step work, then follow up with "why does this step work?" or "give me a similar practice problem." Use our compare tool to see which AI explains things in a way that clicks for you.',
      },
    ],
  },
  {
    id: 'image',
    title: 'Image',
    headline: 'Best AI for Image Generation',
    hidden: true,
    description:
      'Prompt accuracy, art style, text in images: each generator has strengths. We compared Midjourney, DALL·E, Ideogram, and Gemini on the same creative briefs.',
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
          'Midjourney still leads on pure aesthetics. DALL·E 3 follows complex prompts more literally. Ideogram is the one to try when you need readable text inside the image. Gemini (Imagen) is handy for quick, free-tier generation on everyday tasks.',
      },
      {
        question: 'Midjourney vs DALL·E: which is better?',
        answer:
          'Midjourney produces more striking, artistic images. DALL·E 3 sticks closer to what you asked for and lives inside ChatGPT. Pick Midjourney for art direction; DALL·E when prompt accuracy matters more.',
      },
      {
        question: 'Can AI generate product photos for e-commerce?',
        answer:
          'Yes. DALL·E, Ideogram, and Midjourney can mock up products, lifestyle shots, and backgrounds. Mention lighting, background, and camera angle in the prompt. Test a few tools with our live compare to see which matches your brand.',
      },
      {
        question: 'Is there a free AI image generator?',
        answer:
          'Ideogram gives free daily credits. Google Gemini includes free image generation. DALL·E has limited free access through ChatGPT. Midjourney requires a paid plan but tends to produce the most polished art.',
      },
    ],
  },
]

export const howToGuides: HowToGuide[] = [
  {
    slug: 'ai-coding-guide',
    scenarioId: 'coding',
    title: 'How to Use AI for Coding in 5 Steps',
    subtitle: 'From a clear prompt to code you would actually merge',
    steps: [
      {
        title: 'Define your task clearly',
        body: 'Skip vague asks like "help me code." Name the language, inputs, outputs, and edge cases. Example: "Python function, list of integers in, return the two numbers that sum to target."',
      },
      {
        title: 'Pick the right tool',
        body: 'Cursor or Copilot when you are already in the editor. ChatGPT or Claude when you need architecture advice, debugging help, or a plain-English explanation.',
      },
      {
        title: 'Iterate with follow-ups',
        body: 'One prompt rarely finishes the job. Ask for tests, edge-case handling, or a cleaner version. "Add unit tests" and "make this more readable" are high-value follow-ups.',
      },
      {
        title: 'Review and understand',
        body: 'Do not commit code you cannot explain. If something looks off, ask "walk me through this line by line" before it lands in your repo.',
      },
      {
        title: 'Use live comparison',
        body: 'Run the same prompt on two or three tools. Different models handle different languages and tasks better, and seeing them side by side saves guesswork.',
      },
    ],
    tips: [
      'Start with a small, testable function before asking for an entire app',
      'Paste the full error message when debugging; the model needs context',
      'Use .cursorrules or a system prompt to lock in your code style',
    ],
  },
  {
    slug: 'ai-writing-guide',
    scenarioId: 'writing',
    title: 'How to Use AI for Writing in 5 Steps',
    subtitle: 'Write faster without sounding like a template',
    steps: [
      {
        title: 'Set the context',
        body: 'Say who you are, who you are writing to, and the tone you want. Example: "Startup founder emailing investors. Confident, not salesy."',
      },
      {
        title: 'Provide structure',
        body: 'Give headings or an outline before you ask for a draft. AI follows structure better than it invents it from a blank page.',
      },
      {
        title: 'Generate and refine',
        body: 'Get a first draft, then edit in passes: "shorter," "more casual," or "add a number in paragraph 2."',
      },
      {
        title: 'Add your voice',
        body: 'Swap generic lines for your own examples and opinions. The draft gets you most of the way there; your specifics are what make it yours.',
      },
      {
        title: 'Compare tools for your style',
        body: 'Claude leans natural on prose. Grammarly is for polish. Jasper targets marketing copy. Try the same brief in each and keep the output that sounds like you.',
      },
    ],
    tips: [
      'Try "write in the style of [publication]" when you need a specific tone',
      'Ask the model to critique its own draft: "What is weak about this?"',
      'For emails, set a word limit in the first prompt',
    ],
  },
  {
    slug: 'ai-math-guide',
    scenarioId: 'math',
    title: 'How to Use AI for Math in 5 Steps',
    subtitle: 'Learn the steps, not just the answer',
    steps: [
      {
        title: 'State the problem precisely',
        body: 'Include the full equation, constraints, and what you already tried. LaTeX or plain text both work.',
      },
      {
        title: 'Ask for step-by-step',
        body: 'Request "show each step" and "explain why." That turns a solver into something closer to a tutor.',
      },
      {
        title: 'Verify the answer',
        body: 'Plug the result back in. Run the same problem through a second tool. If the answers disagree, work through where they diverged.',
      },
      {
        title: 'Practice similar problems',
        body: 'Ask for three similar problems with increasing difficulty. Doing one more round beats copying the solution once.',
      },
      {
        title: 'Use specialized tools',
        body: 'Wolfram Alpha and Symbolab handle symbolic math well. ChatGPT is stronger on word problems and plain-language explanations.',
      },
    ],
    tips: [
      'On homework, professors often grade process. Understand the steps, not just the final value',
      'Screenshot handwritten work and ask the AI to check your steps',
      'Use our compare tool to find which AI explains concepts in a way you actually follow',
    ],
  },
  {
    slug: 'ai-image-guide',
    scenarioId: 'image',
    title: 'How to Use AI for Image Generation in 5 Steps',
    subtitle: 'From prompt to something you would actually use',
    steps: [
      {
        title: 'Describe the subject',
        body: 'Start with the main thing: "golden retriever puppy on grass." Nail the subject before you worry about style.',
      },
      {
        title: 'Add style and mood',
        body: 'Layer in aesthetics: "watercolor, soft pastels" or "product photo, white background, studio lighting."',
      },
      {
        title: 'Specify composition',
        body: 'Mention angle, framing, and detail level: "close-up, shallow depth of field, centered."',
      },
      {
        title: 'Iterate with variations',
        body: 'Generate a few versions. Change one variable at a time (lighting, palette, style) so you know what moved the result.',
      },
      {
        title: 'Pick the right generator',
        body: 'Midjourney for art. DALL·E for prompt accuracy. Ideogram when you need text in the image. Compare all three here before you commit.',
      },
    ],
    tips: [
      'Negative prompts help: "no blur, no watermark, no extra fingers"',
      'Reference a style: "Studio Ghibli" or "Apple product photography"',
      'For e-commerce, say "clean background" and "professional lighting" upfront',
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
