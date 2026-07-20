import type { ScenarioId } from '../types'
import type { TopicPage, VersusPage, LongTailPage } from './longtail-types'

function topic(
  scenarioId: ScenarioId,
  slug: string,
  title: string,
  keyword: string,
  intro: string,
  toolIds: string[],
  rankings: { toolId: string; verdict: string }[],
  samplePrompt: string,
  faqs: { question: string; answer: string }[],
  metaDescription?: string,
): TopicPage {
  const verdictStarters = ['Our pick for', 'Strong at', 'Good for', 'Works well for']
  return {
    type: 'topic',
    slug,
    scenarioId,
    title,
    metaDescription:
      metaDescription ??
      (intro.length <= 155 ? intro : `${intro.slice(0, 152).replace(/\s+\S*$/, '')}…`),
    keywords: `${keyword}, best ai for ${slug.replace(/-/g, ' ')}, ai tool comparison 2026`,
    intro,
    toolIds,
    rankings: rankings.map((r, i) => ({
      ...r,
      rank: i + 1,
      verdict: r.verdict.replace(/^Best for /, `${verdictStarters[i % verdictStarters.length]} `),
    })),
    samplePrompt,
    faqs,
  }
}

function vs(
  slug: string,
  scenarioId: ScenarioId,
  toolA: string,
  toolB: string,
  winner: string,
  intro: string,
  verdict: string,
  toolAPros: string[],
  toolBPros: string[],
  samplePrompt: string,
  faqs: { question: string; answer: string }[],
  metaDescription?: string,
): VersusPage {
  const nameA = toolA.charAt(0).toUpperCase() + toolA.slice(1)
  const nameB = toolB.charAt(0).toUpperCase() + toolB.slice(1)
  return {
    type: 'versus',
    slug,
    scenarioId,
    title: `${nameA} vs ${nameB}: Which Is Better in 2026?`,
    metaDescription:
      metaDescription ??
      (intro.length <= 155 ? intro : `${intro.slice(0, 152).replace(/\s+\S*$/, '')}…`),
    keywords: `${slug.replace(/-/g, ' ')}, ${toolA} vs ${toolB}, ai comparison 2026`,
    intro,
    toolA,
    toolB,
    winner,
    verdict,
    toolAPros,
    toolBPros,
    samplePrompt,
    faqs,
  }
}

// ─── Coding topics (12) ───────────────────────────────────────────

const codingTopics: TopicPage[] = [
  topic('coding', 'python', 'Best AI for Python in 2026', 'best ai for python',
    'Python shows up everywhere, from quick scripts to pandas notebooks. We ran the main AI coding assistants through real Python tasks to see which ones actually save you time.',
    ['chatgpt', 'cursor', 'claude', 'github-copilot'],
    [
      { toolId: 'chatgpt', verdict: 'Best for walking through Python and small scripts' },
      { toolId: 'cursor', verdict: 'Best when your Python project spans many files' },
      { toolId: 'claude', verdict: 'Best for readable Python you would not be embarrassed to ship' },
      { toolId: 'github-copilot', verdict: 'Best for Python autocomplete inside your editor' },
    ],
    'Write a Python function to merge two sorted lists into one sorted list. Include type hints and docstring.',
    [
      { question: 'What is the best AI for Python beginners?', answer: 'ChatGPT walks beginners through code line by line, which helps early on. Once you have a real project with multiple files, Cursor is more useful. Start with ChatGPT to learn, move to Cursor when you are building things.' },
      { question: 'Can AI write production Python code?', answer: 'Usually, yes, but you still need to read it. ChatGPT and Claude handle most everyday Python fine. Add type hints, run your tests, and do not ship code you cannot explain.' },
      { question: 'Is Cursor good for Python?', answer: 'Yes. Cursor sees your whole repo, so it can suggest changes across modules and help trace bugs without you copy-pasting files into a chat window.' },
    ]),

  topic('coding', 'javascript', 'Best AI for JavaScript in 2026', 'best ai for javascript',
    'If you write JavaScript for the browser or Node.js, an AI assistant is hard to skip at this point. We ran the same JS prompts across the major tools: React patterns, async/await bugs, DOM work.',
    ['cursor', 'chatgpt', 'github-copilot', 'claude'],
    [
      { toolId: 'cursor', verdict: 'Best for React and Next.js with full repo context' },
      { toolId: 'chatgpt', verdict: 'Best for learning JS and untangling error messages' },
      { toolId: 'github-copilot', verdict: 'Best for JS autocomplete in VS Code' },
      { toolId: 'claude', verdict: 'Best for messy async/await logic' },
    ],
    'Write a JavaScript function that debounces user input with TypeScript types. Include a usage example.',
    [
      { question: 'What is the best AI for React development?', answer: 'Cursor is my pick for day-to-day React work because it sees your component tree and can refactor across files. ChatGPT is better when you need someone to explain hooks or patterns in plain English.' },
      { question: 'Can AI help with JavaScript debugging?', answer: 'Paste the error and the relevant code into ChatGPT or Claude and ask what went wrong. Cursor is nicer when the bug depends on files you did not paste, because it already has the project open.' },
    ]),

  topic('coding', 'java', 'Best AI for Java in 2026', 'best ai for java',
    'Java still backs a lot of enterprise backends and Android apps. We sent Spring Boot, OOP, and Kotlin-interop prompts to four assistants and rated the output.',
    ['github-copilot', 'chatgpt', 'cursor', 'claude'],
    [
      { toolId: 'github-copilot', verdict: 'Best for Java boilerplate inside the IDE' },
      { toolId: 'chatgpt', verdict: 'Best for Java concepts and design patterns' },
      { toolId: 'cursor', verdict: 'Best for multi-file Java and Spring work' },
      { toolId: 'claude', verdict: 'Best for sane Java architecture suggestions' },
    ],
    'Create a Java Spring Boot REST controller for a Todo API with CRUD operations. Include validation.',
    [
      { question: 'Is GitHub Copilot good for Java?', answer: 'Yes. Copilot has seen a ton of Java in training, so getters, setters, Spring annotations, and the usual patterns come out fast with little prompting.' },
      { question: 'Can AI help with Java interview prep?', answer: 'ChatGPT and Claude both work well for interview drills: algorithms, data structures, system design. Ask for an explanation after each answer so you are not just memorizing code.' },
    ]),

  topic('coding', 'react', 'Best AI for React in 2026', 'best ai for react',
    'React work is mostly hooks, component trees, and state bugs. We used the same Next.js and TypeScript prompts on each tool, including a pass on unnecessary re-renders.',
    ['cursor', 'chatgpt', 'github-copilot', 'claude'],
    [
      { toolId: 'cursor', verdict: 'Best for React work inside your actual repo' },
      { toolId: 'chatgpt', verdict: 'Best for hooks and component design questions' },
      { toolId: 'github-copilot', verdict: 'Best for JSX autocomplete as you type' },
      { toolId: 'claude', verdict: 'Best for bigger React architecture calls' },
    ],
    'Build a React custom hook for fetching data with loading, error, and retry states. Use TypeScript.',
    [
      { question: 'What is the best AI for React beginners?', answer: 'ChatGPT is easier when you are still learning hooks and props. Once you have a multi-file project, Cursor pays off because it can jump between components for you.' },
      { question: 'Can AI generate React components?', answer: 'Any of these tools can draft a component. Cursor and Copilot are better at matching naming, file structure, and patterns already in your codebase.' },
    ]),

  topic('coding', 'sql', 'Best AI for SQL in 2026', 'best ai for sql',
    'Good SQL still takes thought: nasty joins, window functions, slow queries. We gave each assistant the same database tasks and checked whether the queries would actually run.',
    ['chatgpt', 'claude', 'cursor', 'github-copilot'],
    [
      { toolId: 'chatgpt', verdict: 'Best for tricky SQL and plain-English explanations' },
      { toolId: 'claude', verdict: 'Best for tightening slow queries' },
      { toolId: 'cursor', verdict: 'Best when SQL lives inside a bigger app' },
      { toolId: 'github-copilot', verdict: 'Best for SQL snippets inside application code' },
    ],
    'Write a SQL query to find the top 5 customers by total order value in the last 90 days, including their name and email.',
    [
      { question: 'Can ChatGPT write SQL?', answer: 'Yes. ChatGPT writes solid SQL for PostgreSQL, MySQL, and SQL Server. Paste an execution plan if you want help tuning a slow query.' },
      { question: 'What is the best AI for database design?', answer: 'ChatGPT and Claude both handle schema design fine. Describe your entities and relationships and ask for normalized tables plus indexes you might want.' },
    ]),

  topic('coding', 'debugging', 'Best AI for Debugging Code in 2026', 'best ai for debugging',
    'Debugging eats up developer time. The right AI can spot bugs faster if you feed it errors, stack traces, and enough code context. We threw real failure scenarios at four tools.',
    ['cursor', 'chatgpt', 'claude', 'github-copilot'],
    [
      { toolId: 'cursor', verdict: 'Best for bugs that span your whole codebase' },
      { toolId: 'chatgpt', verdict: 'Best for explaining errors and suggesting fixes' },
      { toolId: 'claude', verdict: 'Best for logic bugs that are not syntax typos' },
      { toolId: 'github-copilot', verdict: 'Best for quick syntax fixes inline' },
    ],
    'I get "TypeError: Cannot read properties of undefined (reading map)" in my React component. Here is my code. Find the bug and fix it.',
    [
      { question: 'How do I use AI to debug code?', answer: 'Give it the error, the code around the failure, and what you expected. Ask for the root cause, not just a patch. Cursor helps most when the bug depends on files you did not paste.' },
      { question: 'Is Cursor better than ChatGPT for debugging?', answer: 'For project-level bugs, Cursor wins because it already has your repo. ChatGPT is faster for a single snippet or a weird error message you want explained.' },
    ]),

  topic('coding', 'web-development', 'Best AI for Web Development in 2026', 'best ai for web development',
    'Full-stack work means HTML, CSS, JS, APIs, and a database in one repo. We asked each assistant to help on landing pages, API routes, and wiring front to back.',
    ['cursor', 'chatgpt', 'claude', 'github-copilot'],
    [
      { toolId: 'cursor', verdict: 'Best for full-stack work in one project' },
      { toolId: 'chatgpt', verdict: 'Best for learning web dev from scratch' },
      { toolId: 'claude', verdict: 'Best for CSS and responsive layouts' },
      { toolId: 'github-copilot', verdict: 'Best for quick HTML/CSS/JS prototypes' },
    ],
    'Create a responsive landing page with HTML and Tailwind CSS. Include a hero section, features grid, and CTA button.',
    [
      { question: 'Can AI build a complete website?', answer: 'You can get a full landing page or dashboard draft out of Cursor or ChatGPT. You still deploy it, test in real browsers, and fix the parts that look wrong on mobile.' },
      { question: 'What is the best AI for frontend development?', answer: 'Cursor for day-to-day project work, ChatGPT when you are learning or mocking something up fast. Claude tends to write cleaner CSS and more accessible HTML.' },
    ]),

  topic('coding', 'typescript', 'Best AI for TypeScript in 2026', 'best ai for typescript',
    'TypeScript generics and strict mode trip up a lot of assistants. We ran the same TS prompts on strict configs, interfaces, and gnarly generic types.',
    ['cursor', 'chatgpt', 'github-copilot', 'claude'],
    [
      { toolId: 'cursor', verdict: 'Best for strict TypeScript across a repo' },
      { toolId: 'github-copilot', verdict: 'Best for TS autocomplete in the editor' },
      { toolId: 'chatgpt', verdict: 'Best for explaining TypeScript types' },
      { toolId: 'claude', verdict: 'Best for hairy generic types' },
    ],
    'Write a TypeScript generic function that deep-clones an object. Handle nested objects and arrays with proper types.',
    [
      { question: 'Does ChatGPT understand TypeScript?', answer: 'Yes. It handles generics, utility types, and strict mode without much hand-holding. It can also convert JS files and add annotations where they belong.' },
      { question: 'Is Copilot good for TypeScript?', answer: 'Copilot picks up types from your codebase and is fast for interfaces and type guards. It feels best when your project already has consistent typing.' },
    ]),

  topic('coding', 'api-development', 'Best AI for API Development in 2026', 'best ai for api development',
    'APIs need sane routes, auth, validation, and docs people can read. We had each tool design REST endpoints and sketch OpenAPI-style specs from the same brief.',
    ['chatgpt', 'cursor', 'claude', 'github-copilot'],
    [
      { toolId: 'chatgpt', verdict: 'Best for API design and OpenAPI specs' },
      { toolId: 'cursor', verdict: 'Best for implementing APIs in an existing repo' },
      { toolId: 'claude', verdict: 'Best for security and auth recommendations' },
      { toolId: 'github-copilot', verdict: 'Best for route handler boilerplate' },
    ],
    'Design a REST API for a blog platform with posts, comments, and users. Include authentication with JWT and rate limiting.',
    [
      { question: 'Can AI design REST APIs?', answer: 'Yes. ChatGPT and Claude both handle endpoint design, request/response shapes, errors, and pagination. They can draft OpenAPI/Swagger docs too if you ask.' },
    ]),

  topic('coding', 'data-science', 'Best AI for Data Science in 2026', 'best ai for data science',
    'Most data science days are pandas, plots, and sklearn. We used the same cleaning and modeling prompts on each assistant and checked the code against real notebook workflows.',
    ['chatgpt', 'claude', 'cursor', 'github-copilot'],
    [
      { toolId: 'chatgpt', verdict: 'Best for pandas, numpy, and ML code' },
      { toolId: 'claude', verdict: 'Best for stats explanations you can follow' },
      { toolId: 'cursor', verdict: 'Best for data science projects with many files' },
      { toolId: 'github-copilot', verdict: 'Best for help inside Jupyter notebooks' },
    ],
    'Write Python code to load a CSV, handle missing values, create a correlation heatmap with seaborn, and train a simple classifier.',
    [
      { question: 'What is the best AI for pandas?', answer: 'ChatGPT is what I reach for first for pandas: cleaning, groupby, merges, pivot tables. It usually explains the steps instead of dumping opaque one-liners.' },
      { question: 'Can AI help with machine learning?', answer: 'It can help with feature ideas, model choice, and hyperparameters, but you still need real metrics on your data. Treat suggestions as a starting point, not a finished model.' },
    ]),

  topic('coding', 'mobile-app', 'Best AI for Mobile App Development in 2026', 'best ai for mobile app development',
    'React Native, Flutter, and native Swift/Kotlin each have their quirks. We ran screen layouts, navigation, and platform-specific prompts through the same four tools.',
    ['cursor', 'chatgpt', 'github-copilot', 'claude'],
    [
      { toolId: 'cursor', verdict: 'Best for React Native and Flutter repos' },
      { toolId: 'chatgpt', verdict: 'Best for mobile UI and navigation patterns' },
      { toolId: 'github-copilot', verdict: 'Best for Swift and Kotlin autocomplete' },
      { toolId: 'claude', verdict: 'Best for mobile app structure decisions' },
    ],
    'Create a React Native screen with a FlatList, pull-to-refresh, and infinite scroll pagination. Use TypeScript.',
    [
      { question: 'Can AI build mobile apps?', answer: 'You can get React Native, Flutter, or SwiftUI screens drafted quickly. You still need real devices or simulators for layout bugs and platform-specific behavior.' },
    ]),

  topic('coding', 'csharp', 'Best AI for C# in 2026', 'best ai for csharp',
    '.NET APIs, LINQ, Entity Framework, Unity scripts. We gave each assistant the same C# tasks and judged how little editing the output needed.',
    ['github-copilot', 'chatgpt', 'cursor', 'claude'],
    [
      { toolId: 'github-copilot', verdict: 'Best for C# inside Visual Studio' },
      { toolId: 'chatgpt', verdict: 'Best for .NET and ASP.NET Core questions' },
      { toolId: 'cursor', verdict: 'Best for multi-file C# projects' },
      { toolId: 'claude', verdict: 'Best for C# design pattern advice' },
    ],
    'Create an ASP.NET Core Web API controller with Entity Framework for a product catalog. Include CRUD and search.',
    [
      { question: 'Is Copilot good for C#?', answer: 'Copilot is strong in Visual Studio and VS Code for C#. It picks up .NET conventions, LINQ, and async/await without much hand-holding.' },
    ]),
]

// ─── Writing topics (10) ──────────────────────────────────────────

const writingTopics: TopicPage[] = [
  topic('writing', 'essays', 'Best AI for Writing Essays in 2026', 'best ai for writing essays',
    'Essays need structure and an argument, not a wall of generated text. We drafted academic pieces on each tool and judged clarity and tone.',
    ['claude', 'chatgpt', 'grammarly', 'jasper'],
    [
      { toolId: 'claude', verdict: 'Best for essays that sound like a person wrote them' },
      { toolId: 'chatgpt', verdict: 'Best for research and building an argument' },
      { toolId: 'grammarly', verdict: 'Best for grammar and academic tone' },
      { toolId: 'jasper', verdict: 'Best for outlines and essay templates' },
    ],
    'Write a 500-word argumentative essay outline on the impact of AI on education. Include thesis, 3 body paragraphs, and conclusion.',
    [
      { question: 'What is the best AI for college essays?', answer: 'Claude usually sounds the most natural for academic prose. Use it for brainstorming and drafts, then add your own analysis and real citations. Check your school\'s AI policy first.' },
      { question: 'Can professors detect AI-written essays?', answer: 'Detection tools are flaky. I would use AI for outlines, grammar, and ideas, then make sure the final draft sounds like you and includes work only you can defend.' },
    ]),

  topic('writing', 'emails', 'Best AI for Writing Emails in 2026', 'best ai for email writing',
    'Cold outreach, follow-ups, awkward replies. We drafted the same business emails on ChatGPT, Claude, Grammarly, and Jasper and compared tone.',
    ['chatgpt', 'claude', 'grammarly', 'jasper'],
    [
      { toolId: 'chatgpt', verdict: 'Best for fast professional email drafts' },
      { toolId: 'claude', verdict: 'Best for polite, nuanced tone' },
      { toolId: 'grammarly', verdict: 'Best for polishing email in Gmail or Outlook' },
      { toolId: 'jasper', verdict: 'Best for sales and marketing emails' },
    ],
    'Write a professional follow-up email after a job interview. Keep it under 100 words, confident but not pushy.',
    [
      { question: 'What is the best AI for business emails?', answer: 'ChatGPT is fastest for a first draft. Grammarly is what I use in Gmail when I need a tone tweak. Claude handles sensitive notes like rejections or negotiations better than the others.' },
    ]),

  topic('writing', 'blog-posts', 'Best AI for Blog Writing in 2026', 'best ai for blog writing',
    'Long posts, headlines, meta descriptions. We gave each tool the same blog brief and checked whether the outline was usable without a full rewrite.',
    ['claude', 'chatgpt', 'jasper', 'grammarly'],
    [
      { toolId: 'claude', verdict: 'Best for long blog posts people actually read' },
      { toolId: 'chatgpt', verdict: 'Best for SEO-friendly structure and keywords' },
      { toolId: 'jasper', verdict: 'Best for marketing blog templates' },
      { toolId: 'grammarly', verdict: 'Best for a final editing pass' },
    ],
    'Write a blog post outline about "10 Productivity Tips for Remote Workers" with SEO-friendly headings and meta description.',
    [
      { question: 'Can AI write SEO blog posts?', answer: 'Yes, if you give it target keywords and a structure. ChatGPT and Claude both work. Jasper is built around marketing templates if you publish a lot of content.' },
    ]),

  topic('writing', 'resume', 'Best AI for Resume Writing in 2026', 'best ai for resume writing',
    'Resumes live or die on bullet points and ATS keywords. We fed each tool real job descriptions and measured how much tailoring it did without inventing experience.',
    ['chatgpt', 'claude', 'grammarly', 'jasper'],
    [
      { toolId: 'chatgpt', verdict: 'Best for tailoring bullets to a job posting' },
      { toolId: 'claude', verdict: 'Best for sharper impact bullets' },
      { toolId: 'grammarly', verdict: 'Best for grammar and clarity' },
      { toolId: 'jasper', verdict: 'Best for resume templates' },
    ],
    'Rewrite these resume bullet points to be more impactful using action verbs and quantified results: "Managed a team. Worked on projects. Improved processes."',
    [
      { question: 'Can AI write a good resume?', answer: 'It can tighten bullets, suggest ATS keywords, and match a job description. You still need to verify every claim and keep the numbers real.' },
    ]),

  topic('writing', 'cover-letter', 'Best AI for Cover Letters in 2026', 'best ai for cover letter',
    'A cover letter should sound like you, not a template. We used the same job posting and background on each tool and rated how personal the drafts felt.',
    ['claude', 'chatgpt', 'grammarly', 'jasper'],
    [
      { toolId: 'claude', verdict: 'Best for cover letters that feel personal' },
      { toolId: 'chatgpt', verdict: 'Best for quick first drafts' },
      { toolId: 'grammarly', verdict: 'Best for tone and grammar polish' },
      { toolId: 'jasper', verdict: 'Best for template-based letters' },
    ],
    'Write a cover letter for a Software Engineer position at a fintech startup. Highlight Python and API development experience.',
    [
      { question: 'Should I use AI for cover letters?', answer: 'Fine for a first draft. Paste the job description and your resume, then swap in specific examples from your work. Recruiters notice generic letters fast.' },
    ]),

  topic('writing', 'social-media', 'Best AI for Social Media in 2026', 'best ai for social media',
    'Threads, LinkedIn posts, captions, short video scripts. We ran the same social prompts on each tool and edited for platform fit.',
    ['jasper', 'chatgpt', 'claude', 'grammarly'],
    [
      { toolId: 'jasper', verdict: 'Best for marketing social content' },
      { toolId: 'chatgpt', verdict: 'Best for posts across different platforms' },
      { toolId: 'claude', verdict: 'Best for LinkedIn thought leadership' },
      { toolId: 'grammarly', verdict: 'Best for quick caption polish' },
    ],
    'Write 5 LinkedIn post ideas about AI tools for developers. Include hooks and call-to-actions for each.',
    [
      { question: 'What is the best AI for Instagram captions?', answer: 'ChatGPT and Jasper both draft captions fine. Jasper has platform templates. Either way, edit until it sounds like your voice, not a bot.' },
    ]),

  topic('writing', 'copywriting', 'Best AI for Copywriting in 2026', 'best ai for copywriting',
    'Ads, landing copy, product blurbs, email campaigns. We asked each assistant for the same marketing angles and compared how much editing the hooks needed.',
    ['jasper', 'chatgpt', 'claude', 'grammarly'],
    [
      { toolId: 'jasper', verdict: 'Best for ads and marketing copy' },
      { toolId: 'chatgpt', verdict: 'Best for multiple copy variations fast' },
      { toolId: 'claude', verdict: 'Best for keeping a consistent brand voice' },
      { toolId: 'grammarly', verdict: 'Best for tone tweaks on finished copy' },
    ],
    'Write 3 versions of a product headline for a project management SaaS. Target audience: startup founders. Max 10 words each.',
    [
      { question: 'Is Jasper worth it for copywriting?', answer: 'Worth it if your team pumps out a lot of branded marketing copy. For occasional ads or landing pages, ChatGPT is enough and cheaper.' },
    ]),

  topic('writing', 'academic-writing', 'Best AI for Academic Writing in 2026', 'best ai for academic writing',
    'Research papers need formal tone and logical structure, not invented citations. Each tool got the same outline and lit-review prompts.',
    ['claude', 'chatgpt', 'grammarly', 'wolfram'],
    [
      { toolId: 'claude', verdict: 'Best for formal academic prose' },
      { toolId: 'chatgpt', verdict: 'Best for summarizing research papers' },
      { toolId: 'grammarly', verdict: 'Best for academic tone and grammar' },
      { toolId: 'wolfram', verdict: 'Best for data and citation support' },
    ],
    'Help me structure a literature review on machine learning in healthcare. Provide section headings and key themes to cover.',
    [
      { question: 'Can AI help with research papers?', answer: 'It can help you brainstorm, outline, and draft sections. Do not let it invent citations or replace your own reading. Check your university\'s AI policy before you submit anything.' },
    ]),

  topic('writing', 'creative-writing', 'Best AI for Creative Writing in 2026', 'best ai for creative writing',
    'Fiction, poetry, dialogue. Creative work lives or dies on voice, so we compared short-story openings and character beats across assistants.',
    ['claude', 'chatgpt', 'jasper', 'grammarly'],
    [
      { toolId: 'claude', verdict: 'Best for dialogue and nuanced storytelling' },
      { toolId: 'chatgpt', verdict: 'Best for plot ideas and world-building' },
      { toolId: 'jasper', verdict: 'Best for structured story templates' },
      { toolId: 'grammarly', verdict: 'Best for prose editing' },
    ],
    'Write the opening paragraph of a sci-fi short story about an AI that discovers emotions. Set the scene in a near-future Tokyo.',
    [
      { question: 'Can AI write fiction?', answer: 'Claude and ChatGPT both write usable fiction. Claude skews more literary. Use AI for brainstorming and unblocking; your edits are what make it yours.' },
    ]),

  topic('writing', 'grammar', 'Best AI for Grammar Check in 2026', 'best ai for grammar check',
    'Grammar mistakes undermine trust fast. We ran the same messy paragraphs through Grammarly, ChatGPT, Claude, and Jasper and compared fixes and explanations.',
    ['grammarly', 'chatgpt', 'claude', 'jasper'],
    [
      { toolId: 'grammarly', verdict: 'Best dedicated grammar and tone checker' },
      { toolId: 'chatgpt', verdict: 'Best for explaining grammar rules' },
      { toolId: 'claude', verdict: 'Best for rewriting awkward sentences' },
      { toolId: 'jasper', verdict: 'Best for on-brand corrections' },
    ],
    'Correct the grammar and improve the clarity of this sentence: "The team have completed there report and its ready for review by the manager."',
    [
      { question: 'Is Grammarly better than ChatGPT for grammar?', answer: 'Grammarly is better for real-time fixes in the browser. ChatGPT is better when you want to know why something is wrong and see a few rewrite options.' },
    ]),
]

// ─── Math topics (8) ────────────────────────────────────────────

const mathTopics: TopicPage[] = [
  topic('math', 'homework', 'Best AI for Math Homework in 2026', 'best ai for math homework',
    'Homework help should show the steps, not just the answer. We tried algebra through calculus problems on Photomath, Wolfram, ChatGPT, and Symbolab.',
    ['photomath', 'wolfram', 'chatgpt', 'symbolab'],
    [
      { toolId: 'photomath', verdict: 'Best for scanning textbook problems' },
      { toolId: 'wolfram', verdict: 'Best for symbolic math and graphs' },
      { toolId: 'chatgpt', verdict: 'Best for explaining math in plain language' },
      { toolId: 'symbolab', verdict: 'Best for step-by-step calculus' },
    ],
    'Solve: 3x² - 12x + 9 = 0. Show each step using the quadratic formula.',
    [
      { question: 'What is the best AI for math homework help?', answer: 'Photomath is fastest for textbook scans. ChatGPT explains the why behind each step. Wolfram handles heavy symbolic work. Use any of them to learn, not just to copy the final number.' },
      { question: 'Can teachers detect AI math help?', answer: 'If you can walk through the solution out loud, you are fine. Ask the AI to explain each step and give you similar practice problems instead of stopping at the answer.' },
    ]),

  topic('math', 'calculus', 'Best AI for Calculus in 2026', 'best ai for calculus',
    'Derivatives, integrals, limits, series. Calculus mistakes hide in algebra, so we checked step-by-step work on each solver.',
    ['wolfram', 'symbolab', 'chatgpt', 'photomath'],
    [
      { toolId: 'wolfram', verdict: 'Best for symbolic calculus and graphs' },
      { toolId: 'symbolab', verdict: 'Best for derivative and integral steps' },
      { toolId: 'chatgpt', verdict: 'Best for explaining calculus concepts' },
      { toolId: 'photomath', verdict: 'Best for quick problem scans' },
    ],
    'Find the derivative of f(x) = x³·ln(x). Show all steps using the product rule.',
    [
      { question: 'Can ChatGPT do calculus?', answer: 'Most of the time, yes, with readable steps. For nasty symbolic integrals, Wolfram Alpha is more reliable. Still worth double-checking the algebra.' },
    ]),

  topic('math', 'algebra', 'Best AI for Algebra in 2026', 'best ai for algebra',
    'Equations, factoring, inequalities, word problems turned into algebra. We ran the same problem set on four tools and compared how they set up the math.',
    ['photomath', 'chatgpt', 'symbolab', 'wolfram'],
    [
      { toolId: 'photomath', verdict: 'Best for fast algebra problem solving' },
      { toolId: 'chatgpt', verdict: 'Best for explaining algebra concepts' },
      { toolId: 'symbolab', verdict: 'Best for step-by-step equation solving' },
      { toolId: 'wolfram', verdict: 'Best for graphing equations' },
    ],
    'Solve the system of equations: 2x + 3y = 12 and x - y = 1. Show the substitution method step by step.',
    [
      { question: 'What is the best free AI for algebra?', answer: 'Photomath covers basic algebra solving for free. ChatGPT gives detailed explanations at no cost. Symbolab shows limited steps on the free tier.' },
    ]),

  topic('math', 'statistics', 'Best AI for Statistics in 2026', 'best ai for statistics',
    'Probability, distributions, hypothesis tests. We gave each tool the same stat homework and checked whether the arithmetic matched Wolfram where it mattered.',
    ['wolfram', 'chatgpt', 'symbolab', 'photomath'],
    [
      { toolId: 'wolfram', verdict: 'Best for statistical computations' },
      { toolId: 'chatgpt', verdict: 'Best for explaining statistical concepts' },
      { toolId: 'symbolab', verdict: 'Best for probability calculations' },
      { toolId: 'photomath', verdict: 'Best for basic stat homework' },
    ],
    'A factory produces items with 5% defect rate. In a sample of 200, what is the probability of finding more than 15 defective items?',
    [
      { question: 'Can AI help with statistics homework?', answer: 'Yes. Wolfram nails the computation side. ChatGPT is better when you need p-values, confidence intervals, or hypothesis testing explained in normal language.' },
    ]),

  topic('math', 'geometry', 'Best AI for Geometry in 2026', 'best ai for geometry',
    'Proofs, areas, volumes, coordinate geometry. Diagram scans and written prompts went through Photomath, ChatGPT, Wolfram, and Symbolab.',
    ['photomath', 'chatgpt', 'wolfram', 'symbolab'],
    [
      { toolId: 'photomath', verdict: 'Best for scanning geometry diagrams' },
      { toolId: 'chatgpt', verdict: 'Best for walking through proofs' },
      { toolId: 'wolfram', verdict: 'Best for geometry calculations' },
      { toolId: 'symbolab', verdict: 'Best for coordinate geometry' },
    ],
    'Find the area of a triangle with vertices at (1,2), (4,6), and (7,1) using the coordinate formula.',
    [
      { question: 'Can AI solve geometry proofs?', answer: 'ChatGPT can walk you through a proof step by step. Photomath is better for calculation problems. Visual proofs still need you to think through the diagram.' },
    ]),

  topic('math', 'word-problems', 'Best AI for Math Word Problems in 2026', 'best ai for math word problems',
    'Word problems fail when the setup is wrong. We used train-and-rate style prompts to see which AI translates English into the right equations.',
    ['chatgpt', 'photomath', 'wolfram', 'symbolab'],
    [
      { toolId: 'chatgpt', verdict: 'Best for setting up word problems correctly' },
      { toolId: 'photomath', verdict: 'Best for scanning printed word problems' },
      { toolId: 'wolfram', verdict: 'Best for applied math word problems' },
      { toolId: 'symbolab', verdict: 'Best for step-by-step solutions' },
    ],
    'A train leaves Station A at 60 mph. Two hours later, another train leaves the same station at 90 mph in the same direction. When does the second train catch the first?',
    [
      { question: 'How do I solve word problems with AI?', answer: 'Paste the problem and ask the AI to name what is being asked, define variables, write the equation, then solve step by step. ChatGPT is especially good at that breakdown.' },
    ]),

  topic('math', 'step-by-step', 'Best AI for Step-by-Step Math Solutions in 2026', 'best ai for step by step math',
    'You need every step, not just the answer at the bottom. Symbolab, Wolfram, ChatGPT, and Photomath all got the same multi-step problems.',
    ['symbolab', 'wolfram', 'chatgpt', 'photomath'],
    [
      { toolId: 'symbolab', verdict: 'Best for detailed algebraic steps' },
      { toolId: 'wolfram', verdict: 'Best for visual step-by-step graphs' },
      { toolId: 'chatgpt', verdict: 'Best for explaining why each step works' },
      { toolId: 'photomath', verdict: 'Best for camera-based step-by-step' },
    ],
    'Integrate ∫(2x + 3)/(x² + 3x + 2) dx using partial fractions. Show every step.',
    [
      { question: 'Which AI shows math steps for free?', answer: 'ChatGPT gives full step-by-step explanations for free. Symbolab and Photomath limit steps on free tiers. Wolfram Alpha needs Pro for every intermediate step.' },
    ]),

  topic('math', 'high-school', 'Best AI for High School Math in 2026', 'best ai for high school math',
    'Algebra through trig and pre-calc. We ran a mix of high school textbook problems through Photomath, ChatGPT, Symbolab, and Wolfram.',
    ['photomath', 'chatgpt', 'symbolab', 'wolfram'],
    [
      { toolId: 'photomath', verdict: 'Best overall for high school homework' },
      { toolId: 'chatgpt', verdict: 'Best for understanding concepts' },
      { toolId: 'symbolab', verdict: 'Best for exam prep practice' },
      { toolId: 'wolfram', verdict: 'Best for graphing and visualization' },
    ],
    'Solve: sin(2θ) = cos(θ) for 0 ≤ θ ≤ 2π. Show all solutions.',
    [
      { question: 'Is Photomath good for high school?', answer: 'It is the app most students already use. Scan a textbook problem and get steps instantly. The Plus tier adds more explanation if you need it.' },
    ]),
]

// ─── Versus pages (12) ────────────────────────────────────────────

const versusPages: VersusPage[] = [
  vs('chatgpt-vs-claude', 'coding', 'chatgpt', 'claude', 'Depends on task',
    'ChatGPT and Claude are the two assistants most developers reach for. Both handle Python, JavaScript, and debugging, but they feel different in daily use.',
    'ChatGPT is faster and more flexible for quick scripts and debugging. Claude writes cleaner code and handles long files better. Pick ChatGPT for speed, Claude for big refactors.',
    ['Fast responses', 'Large plugin ecosystem', 'Strong debugging', 'Easier for beginners'],
    ['Cleaner code', 'Handles long files', 'Clear explanations', 'Conservative safety filters'],
    'Refactor this Python function to use list comprehension and add error handling for empty inputs.',
    [
      { question: 'Is Claude better than ChatGPT for coding?', answer: 'Claude often writes cleaner code. ChatGPT is faster when you are chasing a bug. I would run the same prompt through both on our compare tool before picking a default.' },
      { question: 'Which is cheaper for coding?', answer: 'Both have free tiers. ChatGPT Plus and Claude Pro are $20/month each. API pricing changes often, so check current rates for your volume.' },
    ]),

  vs('chatgpt-vs-gemini', 'coding', 'chatgpt', 'gemini', 'ChatGPT',
    'Gemini and ChatGPT both write code, but they differ on speed, accuracy, and how tightly they tie into other tools.',
    'ChatGPT still edges ahead on code quality and debugging. Gemini is faster and can pull in fresher info through Google Search.',
    ['Clear code explanations', 'Big developer community', 'More coding plugins', 'Strong on algorithms'],
    ['Fast responses', 'Google Search built in', 'Generous free tier', 'Solid multimodal support'],
    'Write a Node.js Express API with JWT authentication and input validation middleware.',
    [
      { question: 'Is Gemini as good as ChatGPT for coding?', answer: 'Gemini has caught up on everyday coding tasks. ChatGPT still wins more often on nasty debugging and algorithm-heavy problems.' },
    ]),

  vs('claude-vs-gemini', 'writing', 'claude', 'gemini', 'Claude',
    'Claude and Gemini both draft emails, essays, and blog posts, but the voice is not the same.',
    'Claude reads more naturally for long-form and creative work. Gemini is faster and better when you need current facts in the copy.',
    ['Natural prose', 'Strong long-form flow', 'Good tone control', 'Solid creative writing'],
    ['Fast drafts', 'Up-to-date facts', 'Reliable on data', 'Free tier available'],
    'Write a 200-word product description for a wireless noise-canceling headphone. Tone: premium but approachable.',
    [
      { question: 'Claude vs Gemini for writing, which wins?', answer: 'Claude for creative and long-form writing. Gemini when you need speed or facts that changed recently. Run the same prompt on both in our compare tool.' },
    ]),

  vs('cursor-vs-copilot', 'coding', 'cursor', 'github-copilot', 'Cursor',
    'Cursor is a full AI-native editor. Copilot is an extension that drops into VS Code or other IDEs you already use.',
    'Cursor wins when the whole repo matters. Copilot wins if you just want inline completions without switching editors.',
    ['Sees the full codebase', 'Multiple models', 'Chat and edits in one app', 'Strong refactoring'],
    ['Works in your current IDE', 'Fast inline completions', 'Easy to start', '$10/month'],
    'Add error handling and logging to all API endpoints in this Express.js project.',
    [
      { question: 'Should I switch from Copilot to Cursor?', answer: 'If you juggle lots of files, Cursor\'s repo awareness is a real upgrade. If you mostly want autocomplete in VS Code, Copilot is simpler and cheaper.' },
      { question: 'Can I use both Cursor and Copilot?', answer: 'Cursor already ships with AI completions, so running Copilot on top is redundant. Pick the full IDE or the extension, not both.' },
    ]),

  vs('chatgpt-vs-copilot', 'coding', 'chatgpt', 'github-copilot', 'Depends on workflow',
    'ChatGPT is a chat assistant. Copilot lives inside your editor and finishes lines as you type.',
    'Use ChatGPT to learn, debug, and talk through architecture. Use Copilot when you want completions without leaving the file. Plenty of devs use both.',
    ['Explains code clearly', 'Handles non-code tasks', 'Good for debugging', 'Architecture chats'],
    ['Inline autocomplete', 'Learns your style', 'No tab switching', 'Lives in your IDE'],
    'Explain what this regex does and suggest a more readable alternative: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/',
    [
      { question: 'Is Copilot better than ChatGPT for coding?', answer: 'Different jobs. Copilot writes code faster inside the editor. ChatGPT is better when you need something explained or debugged. I use both.' },
    ]),

  vs('wolfram-vs-chatgpt', 'math', 'wolfram', 'chatgpt', 'Wolfram for computation, ChatGPT for explanation',
    'Wolfram Alpha computes. ChatGPT explains. For math homework they solve different problems.',
    'Wolfram is more accurate on symbolic math and graphs. ChatGPT is better at word problems and walking you through the why in plain language.',
    ['Precise symbolic math', 'Step-by-step solutions', 'Graphing', 'Hard integrals'],
    ['Plain-language explanations', 'Word problems', 'Follow-up questions', 'Free tier'],
    'Find the eigenvalues and eigenvectors of the matrix [[4, 1], [2, 3]]. Show all steps.',
    [
      { question: 'Is Wolfram Alpha better than ChatGPT for math?', answer: 'Wolfram is more reliable for raw computation. ChatGPT is better when you need to understand why a step works. I use Wolfram for answers and ChatGPT to learn.' },
    ]),

  vs('photomath-vs-symbolab', 'math', 'photomath', 'symbolab', 'Photomath for scanning, Symbolab for steps',
    'Photomath is built around camera scans. Symbolab is built around detailed written steps.',
    'Photomath is faster for homework you can photograph. Symbolab goes deeper on calculus and algebra steps.',
    ['Camera scanning', 'Mobile-first', 'Quick answers', 'Great for K-12'],
    ['Detailed calculus steps', 'Practice problems', 'University-level math', 'Symbolic solving'],
    'Find dy/dx for y = (3x² + 1)/(x - 2) using the quotient rule.',
    [
      { question: 'Photomath or Symbolab for college math?', answer: 'Symbolab for college calculus and linear algebra with fuller steps. Photomath when you just need a fast check on homework.' },
    ]),

  vs('grammarly-vs-chatgpt', 'writing', 'grammarly', 'chatgpt', 'Grammarly for editing, ChatGPT for writing',
    'Grammarly fixes text you already wrote. ChatGPT generates text from a prompt.',
    'Draft in ChatGPT, polish in Grammarly. That is the workflow most writers land on.',
    ['Real-time grammar fixes', 'Browser extension', 'Tone suggestions', 'Plagiarism check'],
    ['Writes from scratch', 'Any writing task', 'Explains rewrites', 'More flexible'],
    'Improve this paragraph for clarity and professional tone: "We was thinking about maybe doing a launch next week but we havent finalized nothing yet."',
    [
      { question: 'Do I need both Grammarly and ChatGPT?', answer: 'They pair well: ChatGPT for drafts, Grammarly for cleanup. If you only want one, ChatGPT does more; Grammarly is tighter for pure editing.' },
    ]),

  vs('claude-vs-chatgpt-writing', 'writing', 'claude', 'chatgpt', 'Claude',
    'For writing only, Claude and ChatGPT are the two most people compare. We ran the same essays, emails, and blog prompts on both.',
    'Claude usually sounds more human on long-form prose. ChatGPT is faster and more useful outside writing tasks.',
    ['Natural prose', 'Strong long-form', 'Nuanced tone', 'Less generic phrasing'],
    ['Faster drafts', 'Good brainstorming', 'Works for anything', 'Huge user base'],
    'Write a professional apology email to a client for a delayed project delivery. Tone: sincere, accountable, solution-oriented.',
    [
      { question: 'Which AI writes more naturally?', answer: 'Most writers I know prefer Claude for natural-sounding text. ChatGPT can read generic until you edit it. Try the same prompt on both in our compare tool.' },
    ]),

  vs('deepseek-vs-chatgpt', 'coding', 'deepseek', 'chatgpt', 'Depends on use case',
    'DeepSeek has become a serious option for coding through the API, especially on price.',
    'DeepSeek matches ChatGPT on a lot of coding tasks at lower API cost. ChatGPT still wins on UI polish and ecosystem.',
    ['Low API cost', 'Strong reasoning', 'Solid code output', 'Open-weight model'],
    ['Polished UI', 'Plugin ecosystem', 'Large community', 'Consistent output'],
    'Implement a binary search tree in Python with insert, search, and delete operations. Include unit tests.',
    [
      { question: 'Is DeepSeek as good as ChatGPT?', answer: 'On many coding benchmarks, DeepSeek is close at a fraction of the API cost. For a chat UI and plugins, ChatGPT is still more convenient.' },
    ]),

  vs('jasper-vs-chatgpt', 'writing', 'jasper', 'chatgpt', 'Jasper for marketing, ChatGPT for general',
    'Jasper is built for marketing copy. ChatGPT is a general assistant that happens to write well.',
    'Jasper wins on marketing templates and brand voice. ChatGPT wins on flexibility and price, especially with the free tier.',
    ['Marketing templates', 'Brand voice tools', 'Team features', 'SEO mode'],
    ['More flexible', 'Better value', 'Any task', 'Stronger base models'],
    'Write 3 ad copy variations for a fitness app targeting busy professionals. Each under 50 words.',
    [
      { question: 'Is Jasper worth $39/month?', answer: 'Worth it for marketing teams shipping lots of branded content. For solo work or small teams, ChatGPT at $20/month or free covers most copy needs.' },
    ]),

  vs('chatgpt-vs-claude-math', 'math', 'chatgpt', 'claude', 'ChatGPT',
    'ChatGPT and Claude both do math, but they approach problems differently. We ran algebra, calculus, and word problems on both.',
    'ChatGPT is slightly better at turning word problems into equations. Claude explains the concepts more clearly once the setup is done.',
    ['Word problem setup', 'Practice problem generation', 'Fast answers', 'Solid arithmetic'],
    ['Clearer explanations', 'Better on proofs', 'Methodical steps', 'Conceptual questions'],
    'A rectangle has perimeter 40 cm and area 96 cm². Find its dimensions by setting up and solving equations.',
    [
      { question: 'ChatGPT or Claude for math homework?', answer: 'ChatGPT when you want the problem solved quickly. Claude when you want to understand the concept. Run your actual homework prompt through both on our compare tool.' },
    ]),
]

// ─── Exports ──────────────────────────────────────────────────────

export const allTopicPages: TopicPage[] = [...codingTopics, ...writingTopics, ...mathTopics]
export const allVersusPages: VersusPage[] = versusPages
export const allLongTailPages: LongTailPage[] = [...allTopicPages, ...allVersusPages]

export function getTopicPage(scenarioId: string, topic: string): TopicPage | undefined {
  return allTopicPages.find((p) => p.scenarioId === scenarioId && p.slug === topic)
}

export function getVersusPage(slug: string): VersusPage | undefined {
  return allVersusPages.find((p) => p.slug === slug)
}

export function getRelatedTopicPages(scenarioId: ScenarioId, excludeSlug?: string): TopicPage[] {
  return allTopicPages.filter((p) => p.scenarioId === scenarioId && p.slug !== excludeSlug).slice(0, 6)
}

export function getAllLongTailPaths(): string[] {
  return allLongTailPages.map((p) =>
    p.type === 'topic' ? `/best-ai-for-${p.scenarioId}/${p.slug}` : `/vs/${p.slug}`,
  )
}
