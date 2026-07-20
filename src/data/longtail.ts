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
): TopicPage {
  return {
    type: 'topic',
    slug,
    scenarioId,
    title,
    metaDescription: `${intro.slice(0, 140)}... Compare tools side by side with live tests.`,
    keywords: `${keyword}, best ai for ${slug.replace(/-/g, ' ')}, ai tool comparison 2026`,
    intro,
    toolIds,
    rankings: rankings.map((r, i) => ({ ...r, rank: i + 1 })),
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
): VersusPage {
  const nameA = toolA.charAt(0).toUpperCase() + toolA.slice(1)
  const nameB = toolB.charAt(0).toUpperCase() + toolB.slice(1)
  return {
    type: 'versus',
    slug,
    scenarioId,
    title: `${nameA} vs ${nameB}: Which Is Better in 2026?`,
    metaDescription: `${intro.slice(0, 140)}... See our side-by-side comparison and live test results.`,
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
    'Python is the most popular programming language, and the right AI assistant can dramatically speed up development. We compared the top AI coding tools specifically for Python tasks — from scripting to data science.',
    ['chatgpt', 'cursor', 'claude', 'github-copilot'],
    [
      { toolId: 'chatgpt', verdict: 'Best for explaining Python concepts and quick scripts' },
      { toolId: 'cursor', verdict: 'Best for Python projects with full codebase context' },
      { toolId: 'claude', verdict: 'Best for clean, readable Python code' },
      { toolId: 'github-copilot', verdict: 'Best for inline Python autocomplete' },
    ],
    'Write a Python function to merge two sorted lists into one sorted list. Include type hints and docstring.',
    [
      { question: 'What is the best AI for Python beginners?', answer: 'ChatGPT is excellent for Python beginners because it explains code step by step. Cursor is better once you start building real projects. Start with ChatGPT for learning, switch to Cursor for development.' },
      { question: 'Can AI write production Python code?', answer: 'Yes, but always review and test. ChatGPT and Claude generate solid Python code for most tasks. Use type hints, run tests, and never deploy code you do not understand.' },
      { question: 'Is Cursor good for Python?', answer: 'Cursor is one of the best AI tools for Python development. It understands your entire project, suggests multi-file changes, and supports debugging across modules.' },
    ]),

  topic('coding', 'javascript', 'Best AI for JavaScript in 2026', 'best ai for javascript',
    'JavaScript powers the web, and AI coding assistants have become essential for frontend and Node.js developers. We tested which AI handles JS frameworks, async code, and DOM manipulation best.',
    ['cursor', 'chatgpt', 'github-copilot', 'claude'],
    [
      { toolId: 'cursor', verdict: 'Best for React/Next.js projects with full context' },
      { toolId: 'chatgpt', verdict: 'Best for learning JS and debugging errors' },
      { toolId: 'github-copilot', verdict: 'Best for fast JS autocomplete in VS Code' },
      { toolId: 'claude', verdict: 'Best for complex async/await patterns' },
    ],
    'Write a JavaScript function that debounces user input with TypeScript types. Include a usage example.',
    [
      { question: 'What is the best AI for React development?', answer: 'Cursor leads for React because it understands component trees and can refactor across files. ChatGPT is great for explaining React hooks and patterns.' },
      { question: 'Can AI help with JavaScript debugging?', answer: 'Yes. Paste your error message and code into ChatGPT or Claude. They identify the issue and suggest fixes. Cursor can debug in context of your full project.' },
    ]),

  topic('coding', 'java', 'Best AI for Java in 2026', 'best ai for java',
    'Java remains critical for enterprise and Android development. We compared AI tools on Spring Boot APIs, OOP patterns, and Android Kotlin interop.',
    ['github-copilot', 'chatgpt', 'cursor', 'claude'],
    [
      { toolId: 'github-copilot', verdict: 'Best for Java boilerplate and IDE integration' },
      { toolId: 'chatgpt', verdict: 'Best for explaining Java concepts and design patterns' },
      { toolId: 'cursor', verdict: 'Best for multi-file Java/Spring projects' },
      { toolId: 'claude', verdict: 'Best for clean Java architecture suggestions' },
    ],
    'Create a Java Spring Boot REST controller for a Todo API with CRUD operations. Include validation.',
    [
      { question: 'Is GitHub Copilot good for Java?', answer: 'Yes. Copilot has strong Java support due to extensive training data. It excels at generating getters, setters, Spring annotations, and common patterns.' },
      { question: 'Can AI help with Java interview prep?', answer: 'ChatGPT and Claude are excellent for Java interview preparation — algorithms, data structures, and system design questions with detailed explanations.' },
    ]),

  topic('coding', 'react', 'Best AI for React in 2026', 'best ai for react',
    'React developers need AI that understands components, hooks, and state management. We tested the top tools on real React tasks including Next.js, TypeScript, and performance optimization.',
    ['cursor', 'chatgpt', 'github-copilot', 'claude'],
    [
      { toolId: 'cursor', verdict: 'Best for React codebase-aware development' },
      { toolId: 'chatgpt', verdict: 'Best for React hooks and component design' },
      { toolId: 'github-copilot', verdict: 'Best for JSX autocomplete' },
      { toolId: 'claude', verdict: 'Best for React architecture decisions' },
    ],
    'Build a React custom hook for fetching data with loading, error, and retry states. Use TypeScript.',
    [
      { question: 'What is the best AI for React beginners?', answer: 'ChatGPT explains React concepts clearly with examples. Once you build projects, Cursor becomes more valuable for navigating component files.' },
      { question: 'Can AI generate React components?', answer: 'All major AI tools generate React components well. Cursor and Copilot excel at generating components that match your existing code style.' },
    ]),

  topic('coding', 'sql', 'Best AI for SQL in 2026', 'best ai for sql',
    'Writing efficient SQL queries is a common developer task. We tested AI tools on complex joins, window functions, query optimization, and database schema design.',
    ['chatgpt', 'claude', 'cursor', 'github-copilot'],
    [
      { toolId: 'chatgpt', verdict: 'Best for complex SQL queries and explanations' },
      { toolId: 'claude', verdict: 'Best for query optimization suggestions' },
      { toolId: 'cursor', verdict: 'Best when SQL is part of a larger codebase' },
      { toolId: 'github-copilot', verdict: 'Best for inline SQL in application code' },
    ],
    'Write a SQL query to find the top 5 customers by total order value in the last 90 days, including their name and email.',
    [
      { question: 'Can ChatGPT write SQL?', answer: 'Yes, ChatGPT writes excellent SQL for PostgreSQL, MySQL, and SQL Server. It explains query logic and can optimize slow queries when you share execution plans.' },
      { question: 'What is the best AI for database design?', answer: 'ChatGPT and Claude both handle schema design well. Describe your entities and relationships, and they will suggest normalized table structures with indexes.' },
    ]),

  topic('coding', 'debugging', 'Best AI for Debugging Code in 2026', 'best ai for debugging',
    'Debugging eats up developer time. The right AI can identify bugs faster by analyzing error messages, stack traces, and code context. We compared tools on real debugging scenarios.',
    ['cursor', 'chatgpt', 'claude', 'github-copilot'],
    [
      { toolId: 'cursor', verdict: 'Best for debugging within your full codebase' },
      { toolId: 'chatgpt', verdict: 'Best for explaining errors and suggesting fixes' },
      { toolId: 'claude', verdict: 'Best for logical bug analysis' },
      { toolId: 'github-copilot', verdict: 'Best for fixing syntax errors inline' },
    ],
    'I get "TypeError: Cannot read properties of undefined (reading map)" in my React component. Here is my code — find the bug and fix it.',
    [
      { question: 'How do I use AI to debug code?', answer: 'Paste the error message, relevant code, and what you expected to happen. Ask AI to explain the root cause, not just the fix. Cursor can debug across your entire project without copy-pasting.' },
      { question: 'Is Cursor better than ChatGPT for debugging?', answer: 'Cursor is better for project-level bugs because it sees all your files. ChatGPT is better for isolated snippets and when you need detailed explanations of unfamiliar errors.' },
    ]),

  topic('coding', 'web-development', 'Best AI for Web Development in 2026', 'best ai for web development',
    'Full-stack web development spans HTML, CSS, JavaScript, APIs, and databases. We tested which AI handles end-to-end web projects most effectively.',
    ['cursor', 'chatgpt', 'claude', 'github-copilot'],
    [
      { toolId: 'cursor', verdict: 'Best all-in-one for full-stack web projects' },
      { toolId: 'chatgpt', verdict: 'Best for learning web dev concepts' },
      { toolId: 'claude', verdict: 'Best for CSS and responsive design' },
      { toolId: 'github-copilot', verdict: 'Best for rapid HTML/CSS/JS prototyping' },
    ],
    'Create a responsive landing page with HTML and Tailwind CSS. Include a hero section, features grid, and CTA button.',
    [
      { question: 'Can AI build a complete website?', answer: 'AI can generate complete landing pages, dashboards, and web apps. Cursor and ChatGPT handle full-stack projects. You will still need to deploy, test, and customize.' },
      { question: 'What is the best AI for frontend development?', answer: 'Cursor for project work, ChatGPT for learning and prototyping. Claude produces particularly clean CSS and accessible HTML.' },
    ]),

  topic('coding', 'typescript', 'Best AI for TypeScript in 2026', 'best ai for typescript',
    'TypeScript adds type safety to JavaScript, and AI tools vary in how well they handle generics, interfaces, and strict mode. We compared the top assistants for TS development.',
    ['cursor', 'chatgpt', 'github-copilot', 'claude'],
    [
      { toolId: 'cursor', verdict: 'Best for TypeScript projects with strict types' },
      { toolId: 'github-copilot', verdict: 'Best for TS autocomplete in IDE' },
      { toolId: 'chatgpt', verdict: 'Best for explaining TypeScript types' },
      { toolId: 'claude', verdict: 'Best for complex generic types' },
    ],
    'Write a TypeScript generic function that deep-clones an object. Handle nested objects and arrays with proper types.',
    [
      { question: 'Does ChatGPT understand TypeScript?', answer: 'Yes. ChatGPT handles TypeScript well including generics, utility types, and strict mode. It can convert JavaScript to TypeScript and add proper type annotations.' },
      { question: 'Is Copilot good for TypeScript?', answer: 'GitHub Copilot has excellent TypeScript support and learns from your codebase types. It is especially fast for interface definitions and type guards.' },
    ]),

  topic('coding', 'api-development', 'Best AI for API Development in 2026', 'best ai for api development',
    'Building REST and GraphQL APIs requires careful design. We tested AI tools on endpoint design, authentication, validation, and documentation.',
    ['chatgpt', 'cursor', 'claude', 'github-copilot'],
    [
      { toolId: 'chatgpt', verdict: 'Best for API design and OpenAPI specs' },
      { toolId: 'cursor', verdict: 'Best for implementing APIs in existing projects' },
      { toolId: 'claude', verdict: 'Best for API security recommendations' },
      { toolId: 'github-copilot', verdict: 'Best for route handler boilerplate' },
    ],
    'Design a REST API for a blog platform with posts, comments, and users. Include authentication with JWT and rate limiting.',
    [
      { question: 'Can AI design REST APIs?', answer: 'Yes. ChatGPT and Claude excel at API design — endpoints, request/response schemas, error handling, and pagination. They can generate OpenAPI/Swagger documentation too.' },
    ]),

  topic('coding', 'data-science', 'Best AI for Data Science in 2026', 'best ai for data science',
    'Data scientists use Python, pandas, and ML libraries daily. We compared AI tools on data cleaning, visualization, statistical analysis, and machine learning tasks.',
    ['chatgpt', 'claude', 'cursor', 'github-copilot'],
    [
      { toolId: 'chatgpt', verdict: 'Best for pandas, numpy, and ML code' },
      { toolId: 'claude', verdict: 'Best for statistical analysis explanations' },
      { toolId: 'cursor', verdict: 'Best for data science project workflows' },
      { toolId: 'github-copilot', verdict: 'Best for Jupyter notebook assistance' },
    ],
    'Write Python code to load a CSV, handle missing values, create a correlation heatmap with seaborn, and train a simple classifier.',
    [
      { question: 'What is the best AI for pandas?', answer: 'ChatGPT is the top choice for pandas code generation. It handles data cleaning, groupby operations, merges, and pivot tables with clear explanations.' },
      { question: 'Can AI help with machine learning?', answer: 'Yes. ChatGPT and Claude can help with feature engineering, model selection, hyperparameter tuning, and interpreting results. Always validate ML outputs with real metrics.' },
    ]),

  topic('coding', 'mobile-app', 'Best AI for Mobile App Development in 2026', 'best ai for mobile app development',
    'Mobile development with React Native, Flutter, or Swift requires specialized AI knowledge. We tested tools on cross-platform and native mobile tasks.',
    ['cursor', 'chatgpt', 'github-copilot', 'claude'],
    [
      { toolId: 'cursor', verdict: 'Best for React Native/Flutter projects' },
      { toolId: 'chatgpt', verdict: 'Best for mobile UI components and navigation' },
      { toolId: 'github-copilot', verdict: 'Best for Swift/Kotlin autocomplete' },
      { toolId: 'claude', verdict: 'Best for mobile architecture patterns' },
    ],
    'Create a React Native screen with a FlatList, pull-to-refresh, and infinite scroll pagination. Use TypeScript.',
    [
      { question: 'Can AI build mobile apps?', answer: 'AI can generate React Native, Flutter, and SwiftUI code. You will need to test on real devices and handle platform-specific issues manually.' },
    ]),

  topic('coding', 'csharp', 'Best AI for C# in 2026', 'best ai for csharp',
    'C# powers .NET, Unity games, and enterprise applications. We compared AI tools on ASP.NET Core, LINQ, Entity Framework, and Unity scripting.',
    ['github-copilot', 'chatgpt', 'cursor', 'claude'],
    [
      { toolId: 'github-copilot', verdict: 'Best for C# in Visual Studio' },
      { toolId: 'chatgpt', verdict: 'Best for .NET and ASP.NET Core' },
      { toolId: 'cursor', verdict: 'Best for multi-file C# projects' },
      { toolId: 'claude', verdict: 'Best for C# design patterns' },
    ],
    'Create an ASP.NET Core Web API controller with Entity Framework for a product catalog. Include CRUD and search.',
    [
      { question: 'Is Copilot good for C#?', answer: 'GitHub Copilot has excellent C# support in Visual Studio and VS Code. It understands .NET conventions, LINQ, and async patterns natively.' },
    ]),
]

// ─── Writing topics (10) ──────────────────────────────────────────

const writingTopics: TopicPage[] = [
  topic('writing', 'essays', 'Best AI for Writing Essays in 2026', 'best ai for writing essays',
    'Students and professionals need AI that helps with essay structure, arguments, and clarity — not just generating text. We compared tools on academic writing quality.',
    ['claude', 'chatgpt', 'grammarly', 'jasper'],
    [
      { toolId: 'claude', verdict: 'Best for natural, well-structured essays' },
      { toolId: 'chatgpt', verdict: 'Best for research and argument development' },
      { toolId: 'grammarly', verdict: 'Best for grammar and academic tone' },
      { toolId: 'jasper', verdict: 'Best for essay outlines and templates' },
    ],
    'Write a 500-word argumentative essay outline on the impact of AI on education. Include thesis, 3 body paragraphs, and conclusion.',
    [
      { question: 'What is the best AI for college essays?', answer: 'Claude produces the most natural-sounding academic prose. Use it for brainstorming and drafting, then add your own analysis and citations. Always follow your institution\'s AI policy.' },
      { question: 'Can professors detect AI-written essays?', answer: 'AI detection tools are unreliable. The best approach is using AI as a writing assistant — for outlines, grammar, and ideas — while ensuring the final work reflects your own thinking.' },
    ]),

  topic('writing', 'emails', 'Best AI for Writing Emails in 2026', 'best ai for email writing',
    'Professional emails require the right tone, brevity, and clarity. We tested AI tools on cold outreach, follow-ups, meeting requests, and difficult conversations.',
    ['chatgpt', 'claude', 'grammarly', 'jasper'],
    [
      { toolId: 'chatgpt', verdict: 'Best for quick professional emails' },
      { toolId: 'claude', verdict: 'Best for nuanced, polite tone' },
      { toolId: 'grammarly', verdict: 'Best for real-time email polish' },
      { toolId: 'jasper', verdict: 'Best for sales and marketing emails' },
    ],
    'Write a professional follow-up email after a job interview. Keep it under 100 words, confident but not pushy.',
    [
      { question: 'What is the best AI for business emails?', answer: 'ChatGPT is fastest for drafting emails. Grammarly is best for polishing tone in Gmail/Outlook. Claude excels at delicate emails like rejections or negotiations.' },
    ]),

  topic('writing', 'blog-posts', 'Best AI for Blog Writing in 2026', 'best ai for blog writing',
    'Bloggers need AI that produces engaging, SEO-friendly content. We compared tools on long-form articles, headlines, and content structure.',
    ['claude', 'chatgpt', 'jasper', 'grammarly'],
    [
      { toolId: 'claude', verdict: 'Best for long-form, engaging blog posts' },
      { toolId: 'chatgpt', verdict: 'Best for SEO-optimized content' },
      { toolId: 'jasper', verdict: 'Best for marketing blog templates' },
      { toolId: 'grammarly', verdict: 'Best for final editing pass' },
    ],
    'Write a blog post outline about "10 Productivity Tips for Remote Workers" with SEO-friendly headings and meta description.',
    [
      { question: 'Can AI write SEO blog posts?', answer: 'Yes. ChatGPT and Claude both handle SEO content well when you provide target keywords and structure. Jasper is built specifically for marketing content with SEO templates.' },
    ]),

  topic('writing', 'resume', 'Best AI for Resume Writing in 2026', 'best ai for resume writing',
    'A strong resume can make or break your job search. We tested AI tools on resume writing, ATS optimization, and tailoring for specific job descriptions.',
    ['chatgpt', 'claude', 'grammarly', 'jasper'],
    [
      { toolId: 'chatgpt', verdict: 'Best for tailoring resumes to job descriptions' },
      { toolId: 'claude', verdict: 'Best for impactful bullet points' },
      { toolId: 'grammarly', verdict: 'Best for grammar and clarity' },
      { toolId: 'jasper', verdict: 'Best for resume templates' },
    ],
    'Rewrite these resume bullet points to be more impactful using action verbs and quantified results: "Managed a team. Worked on projects. Improved processes."',
    [
      { question: 'Can AI write a good resume?', answer: 'AI can significantly improve your resume by rewriting bullet points, optimizing for ATS keywords, and tailoring content to job descriptions. Always verify facts and add your real achievements.' },
    ]),

  topic('writing', 'cover-letter', 'Best AI for Cover Letters in 2026', 'best ai for cover letter',
    'Cover letters need personalization and genuine enthusiasm. We compared AI tools on writing compelling, job-specific cover letters.',
    ['claude', 'chatgpt', 'grammarly', 'jasper'],
    [
      { toolId: 'claude', verdict: 'Best for natural, personalized cover letters' },
      { toolId: 'chatgpt', verdict: 'Best for quick cover letter drafts' },
      { toolId: 'grammarly', verdict: 'Best for tone and grammar polish' },
      { toolId: 'jasper', verdict: 'Best for template-based letters' },
    ],
    'Write a cover letter for a Software Engineer position at a fintech startup. Highlight Python and API development experience.',
    [
      { question: 'Should I use AI for cover letters?', answer: 'AI is excellent for cover letter first drafts. Provide the job description and your resume, then personalize with specific examples. Recruiters value authenticity over perfection.' },
    ]),

  topic('writing', 'social-media', 'Best AI for Social Media in 2026', 'best ai for social media',
    'Social media content needs to be short, engaging, and platform-specific. We tested AI on Twitter/X threads, LinkedIn posts, Instagram captions, and TikTok scripts.',
    ['jasper', 'chatgpt', 'claude', 'grammarly'],
    [
      { toolId: 'jasper', verdict: 'Best for marketing social content' },
      { toolId: 'chatgpt', verdict: 'Best for versatile platform content' },
      { toolId: 'claude', verdict: 'Best for LinkedIn thought leadership' },
      { toolId: 'grammarly', verdict: 'Best for quick caption polish' },
    ],
    'Write 5 LinkedIn post ideas about AI tools for developers. Include hooks and call-to-actions for each.',
    [
      { question: 'What is the best AI for Instagram captions?', answer: 'ChatGPT and Jasper both handle social captions well. Jasper has platform-specific templates. Keep captions authentic by editing AI output to match your voice.' },
    ]),

  topic('writing', 'copywriting', 'Best AI for Copywriting in 2026', 'best ai for copywriting',
    'Copywriting demands persuasive, concise language that drives action. We compared AI tools on ad copy, landing pages, product descriptions, and email campaigns.',
    ['jasper', 'chatgpt', 'claude', 'grammarly'],
    [
      { toolId: 'jasper', verdict: 'Best for marketing copy and ads' },
      { toolId: 'chatgpt', verdict: 'Best for versatile copy variations' },
      { toolId: 'claude', verdict: 'Best for brand voice consistency' },
      { toolId: 'grammarly', verdict: 'Best for tone adjustment' },
    ],
    'Write 3 versions of a product headline for a project management SaaS. Target audience: startup founders. Max 10 words each.',
    [
      { question: 'Is Jasper worth it for copywriting?', answer: 'Jasper is purpose-built for marketing copy with templates for ads, emails, and landing pages. For occasional copywriting, ChatGPT is sufficient. For teams producing high volume, Jasper saves time.' },
    ]),

  topic('writing', 'academic-writing', 'Best AI for Academic Writing in 2026', 'best ai for academic writing',
    'Academic writing requires formal tone, proper citations, and logical argumentation. We tested AI tools on research papers, literature reviews, and thesis chapters.',
    ['claude', 'chatgpt', 'grammarly', 'wolfram'],
    [
      { toolId: 'claude', verdict: 'Best for formal academic prose' },
      { toolId: 'chatgpt', verdict: 'Best for research summarization' },
      { toolId: 'grammarly', verdict: 'Best for academic tone and grammar' },
      { toolId: 'wolfram', verdict: 'Best for data and citations support' },
    ],
    'Help me structure a literature review on machine learning in healthcare. Provide section headings and key themes to cover.',
    [
      { question: 'Can AI help with research papers?', answer: 'AI can help brainstorm, outline, and draft sections. It should not replace original research or generate citations you have not verified. Always check your university\'s AI policy.' },
    ]),

  topic('writing', 'creative-writing', 'Best AI for Creative Writing in 2026', 'best ai for creative writing',
    'Creative writing — fiction, poetry, storytelling — requires imagination and voice. We compared AI tools on short stories, character development, and dialogue.',
    ['claude', 'chatgpt', 'jasper', 'grammarly'],
    [
      { toolId: 'claude', verdict: 'Best for nuanced storytelling and dialogue' },
      { toolId: 'chatgpt', verdict: 'Best for plot ideas and world-building' },
      { toolId: 'jasper', verdict: 'Best for structured story templates' },
      { toolId: 'grammarly', verdict: 'Best for prose editing' },
    ],
    'Write the opening paragraph of a sci-fi short story about an AI that discovers emotions. Set the scene in a near-future Tokyo.',
    [
      { question: 'Can AI write fiction?', answer: 'Claude and ChatGPT both produce creative fiction. Claude tends toward more literary prose. Use AI for brainstorming, overcoming writer\'s block, and editing — your unique voice makes the story yours.' },
    ]),

  topic('writing', 'grammar', 'Best AI for Grammar Check in 2026', 'best ai for grammar check',
    'Grammar tools catch errors that undermine credibility. We compared AI-powered grammar checkers on accuracy, tone suggestions, and real-time editing.',
    ['grammarly', 'chatgpt', 'claude', 'jasper'],
    [
      { toolId: 'grammarly', verdict: 'Best dedicated grammar and tone checker' },
      { toolId: 'chatgpt', verdict: 'Best for explaining grammar rules' },
      { toolId: 'claude', verdict: 'Best for rewriting awkward sentences' },
      { toolId: 'jasper', verdict: 'Best for brand-consistent corrections' },
    ],
    'Correct the grammar and improve the clarity of this sentence: "The team have completed there report and its ready for review by the manager."',
    [
      { question: 'Is Grammarly better than ChatGPT for grammar?', answer: 'Grammarly is better for real-time grammar checking with browser integration. ChatGPT is better when you need explanations of why something is wrong and multiple rewrite options.' },
    ]),
]

// ─── Math topics (8) ────────────────────────────────────────────

const mathTopics: TopicPage[] = [
  topic('math', 'homework', 'Best AI for Math Homework in 2026', 'best ai for math homework',
    'Students need AI that explains math step by step, not just gives answers. We compared tools on homework help across algebra, geometry, and calculus.',
    ['photomath', 'wolfram', 'chatgpt', 'symbolab'],
    [
      { toolId: 'photomath', verdict: 'Best for scanning textbook problems' },
      { toolId: 'wolfram', verdict: 'Best for symbolic math and graphs' },
      { toolId: 'chatgpt', verdict: 'Best for explaining concepts in plain language' },
      { toolId: 'symbolab', verdict: 'Best for step-by-step calculus' },
    ],
    'Solve: 3x² - 12x + 9 = 0. Show each step using the quadratic formula.',
    [
      { question: 'What is the best AI for math homework help?', answer: 'Photomath is best for quick scans of textbook problems. ChatGPT explains the "why" behind each step. Wolfram Alpha handles advanced symbolic math. Use AI to learn, not just copy answers.' },
      { question: 'Can teachers detect AI math help?', answer: 'Focus on understanding the steps. If you can explain the solution process, you have learned. Use AI as a tutor — ask it to explain each step and give you practice problems.' },
    ]),

  topic('math', 'calculus', 'Best AI for Calculus in 2026', 'best ai for calculus',
    'Calculus requires precise step-by-step work. We tested AI tools on derivatives, integrals, limits, and series convergence.',
    ['wolfram', 'symbolab', 'chatgpt', 'photomath'],
    [
      { toolId: 'wolfram', verdict: 'Best for symbolic calculus and graphs' },
      { toolId: 'symbolab', verdict: 'Best for detailed derivative/integration steps' },
      { toolId: 'chatgpt', verdict: 'Best for explaining calculus concepts' },
      { toolId: 'photomath', verdict: 'Best for quick problem scanning' },
    ],
    'Find the derivative of f(x) = x³·ln(x). Show all steps using the product rule.',
    [
      { question: 'Can ChatGPT do calculus?', answer: 'ChatGPT handles most calculus problems well with clear explanations. For complex symbolic integration, Wolfram Alpha is more reliable. Always verify results.' },
    ]),

  topic('math', 'algebra', 'Best AI for Algebra in 2026', 'best ai for algebra',
    'Algebra is the foundation of higher math. We compared AI tools on solving equations, factoring, inequalities, and word problems.',
    ['photomath', 'chatgpt', 'symbolab', 'wolfram'],
    [
      { toolId: 'photomath', verdict: 'Best for quick algebra problem solving' },
      { toolId: 'chatgpt', verdict: 'Best for explaining algebra concepts' },
      { toolId: 'symbolab', verdict: 'Best for step-by-step equation solving' },
      { toolId: 'wolfram', verdict: 'Best for graphing equations' },
    ],
    'Solve the system of equations: 2x + 3y = 12 and x - y = 1. Show the substitution method step by step.',
    [
      { question: 'What is the best free AI for algebra?', answer: 'Photomath offers free basic algebra solving. ChatGPT provides free detailed explanations. Symbolab shows limited steps on the free tier.' },
    ]),

  topic('math', 'statistics', 'Best AI for Statistics in 2026', 'best ai for statistics',
    'Statistics involves probability, distributions, hypothesis testing, and data interpretation. We tested AI on stat problems and data analysis.',
    ['wolfram', 'chatgpt', 'symbolab', 'photomath'],
    [
      { toolId: 'wolfram', verdict: 'Best for statistical computations and distributions' },
      { toolId: 'chatgpt', verdict: 'Best for explaining statistical concepts' },
      { toolId: 'symbolab', verdict: 'Best for probability calculations' },
      { toolId: 'photomath', verdict: 'Best for basic stat homework' },
    ],
    'A factory produces items with 5% defect rate. In a sample of 200, what is the probability of finding more than 15 defective items?',
    [
      { question: 'Can AI help with statistics homework?', answer: 'Yes. Wolfram Alpha handles statistical computations precisely. ChatGPT explains concepts like p-values, confidence intervals, and hypothesis testing in plain language.' },
    ]),

  topic('math', 'geometry', 'Best AI for Geometry in 2026', 'best ai for geometry',
    'Geometry problems often involve visual reasoning. We compared AI tools on proofs, area/volume calculations, and coordinate geometry.',
    ['photomath', 'chatgpt', 'wolfram', 'symbolab'],
    [
      { toolId: 'photomath', verdict: 'Best for scanning geometry diagrams' },
      { toolId: 'chatgpt', verdict: 'Best for explaining geometric proofs' },
      { toolId: 'wolfram', verdict: 'Best for geometric computations' },
      { toolId: 'symbolab', verdict: 'Best for coordinate geometry' },
    ],
    'Find the area of a triangle with vertices at (1,2), (4,6), and (7,1) using the coordinate formula.',
    [
      { question: 'Can AI solve geometry proofs?', answer: 'ChatGPT can guide you through geometric proofs step by step. Photomath handles calculation-based geometry. Visual proofs still require human reasoning.' },
    ]),

  topic('math', 'word-problems', 'Best AI for Math Word Problems in 2026', 'best ai for math word problems',
    'Word problems require translating English into math equations. We tested which AI best understands context and sets up equations correctly.',
    ['chatgpt', 'photomath', 'wolfram', 'symbolab'],
    [
      { toolId: 'chatgpt', verdict: 'Best for understanding and setting up word problems' },
      { toolId: 'photomath', verdict: 'Best for scanning printed word problems' },
      { toolId: 'wolfram', verdict: 'Best for complex applied math problems' },
      { toolId: 'symbolab', verdict: 'Best for step-by-step solutions' },
    ],
    'A train leaves Station A at 60 mph. Two hours later, another train leaves the same station at 90 mph in the same direction. When does the second train catch the first?',
    [
      { question: 'How do I solve word problems with AI?', answer: 'Paste the word problem and ask AI to: 1) Identify what is being asked, 2) Define variables, 3) Set up the equation, 4) Solve step by step. ChatGPT excels at this breakdown.' },
    ]),

  topic('math', 'step-by-step', 'Best AI for Step-by-Step Math Solutions in 2026', 'best ai for step by step math',
    'Learning math requires seeing every step, not just the final answer. We compared which AI provides the clearest step-by-step explanations.',
    ['symbolab', 'wolfram', 'chatgpt', 'photomath'],
    [
      { toolId: 'symbolab', verdict: 'Best for detailed algebraic steps' },
      { toolId: 'wolfram', verdict: 'Best for visual step-by-step graphs' },
      { toolId: 'chatgpt', verdict: 'Best for explaining why each step works' },
      { toolId: 'photomath', verdict: 'Best for camera-based step-by-step' },
    ],
    'Integrate ∫(2x + 3)/(x² + 3x + 2) dx using partial fractions. Show every step.',
    [
      { question: 'Which AI shows math steps for free?', answer: 'ChatGPT provides free step-by-step explanations. Symbolab shows limited steps free. Photomath basic steps are free. Wolfram Alpha requires Pro for full steps.' },
    ]),

  topic('math', 'high-school', 'Best AI for High School Math in 2026', 'best ai for high school math',
    'High school math covers algebra, geometry, trigonometry, and pre-calculus. We tested AI tools across the full high school math curriculum.',
    ['photomath', 'chatgpt', 'symbolab', 'wolfram'],
    [
      { toolId: 'photomath', verdict: 'Best overall for high school math homework' },
      { toolId: 'chatgpt', verdict: 'Best for understanding concepts' },
      { toolId: 'symbolab', verdict: 'Best for exam prep with practice problems' },
      { toolId: 'wolfram', verdict: 'Best for graphing and visualization' },
    ],
    'Solve: sin(2θ) = cos(θ) for 0 ≤ θ ≤ 2π. Show all solutions.',
    [
      { question: 'Is Photomath good for high school?', answer: 'Photomath is the most popular AI math app for high school students. Scan any problem from your textbook and get instant step-by-step solutions. The Plus version adds more detailed explanations.' },
    ]),
]

// ─── Versus pages (12) ────────────────────────────────────────────

const versusPages: VersusPage[] = [
  vs('chatgpt-vs-claude', 'coding', 'chatgpt', 'claude', 'Depends on task',
    'ChatGPT and Claude are the two most popular AI assistants for coding. Both handle Python, JavaScript, and debugging well, but they have distinct strengths.',
    'ChatGPT wins for versatility and speed. Claude wins for code quality and long-context projects. For quick scripts, ChatGPT. For refactoring large codebases, Claude.',
    ['Faster response times', 'Broader plugin ecosystem', 'Strong at debugging', 'Better for beginners'],
    ['Cleaner code output', 'Better at long files', 'More natural explanations', 'Stronger safety'],
    'Refactor this Python function to use list comprehension and add error handling for empty inputs.',
    [
      { question: 'Is Claude better than ChatGPT for coding?', answer: 'Claude often produces cleaner, more readable code. ChatGPT is faster and better at debugging. For most developers, trying both with our live compare tool is the best approach.' },
      { question: 'Which is cheaper for coding?', answer: 'Both offer free tiers. ChatGPT Plus and Claude Pro are both $20/month. API pricing varies — check current rates for your usage volume.' },
    ]),

  vs('chatgpt-vs-gemini', 'coding', 'chatgpt', 'gemini', 'ChatGPT',
    'Google Gemini and OpenAI ChatGPT are competing for the top AI assistant spot. For coding tasks, both are capable but differ in speed, accuracy, and integration.',
    'ChatGPT has a slight edge in code quality and debugging. Gemini is faster and integrates with Google Search for up-to-date information.',
    ['Better code explanations', 'Larger developer community', 'More coding plugins', 'Stronger at algorithms'],
    ['Faster responses', 'Google Search integration', 'Free tier is generous', 'Good multimodal support'],
    'Write a Node.js Express API with JWT authentication and input validation middleware.',
    [
      { question: 'Is Gemini as good as ChatGPT for coding?', answer: 'Gemini has closed the gap significantly. For most coding tasks, both perform similarly. ChatGPT still leads for complex debugging and algorithm problems.' },
    ]),

  vs('claude-vs-gemini', 'writing', 'claude', 'gemini', 'Claude',
    'Claude and Gemini both handle writing tasks, but their output styles differ noticeably. We compared them on emails, essays, and creative writing.',
    'Claude produces more natural, human-like prose. Gemini is faster and better for factual content with current information.',
    ['More natural writing style', 'Better long-form coherence', 'Excellent tone control', 'Strong at creative writing'],
    ['Faster generation', 'Real-time information', 'Good factual accuracy', 'Free tier available'],
    'Write a 200-word product description for a wireless noise-canceling headphone. Tone: premium but approachable.',
    [
      { question: 'Claude vs Gemini for writing — which wins?', answer: 'Claude for creative and long-form writing. Gemini for factual content and speed. Test both with the same prompt using our compare tool.' },
    ]),

  vs('cursor-vs-copilot', 'coding', 'cursor', 'github-copilot', 'Cursor',
    'Cursor and GitHub Copilot are the two leading AI code editors. Cursor is a full AI-native IDE, while Copilot is an extension for existing editors.',
    'Cursor wins for complex projects needing codebase awareness. Copilot wins for lightweight inline completions in your existing workflow.',
    ['Full codebase context', 'Multi-model support', 'Chat + edit in one IDE', 'Better for refactoring'],
    ['Works in any IDE', 'Faster inline suggestions', 'Lower learning curve', 'Cheaper ($10/mo)'],
    'Add error handling and logging to all API endpoints in this Express.js project.',
    [
      { question: 'Should I switch from Copilot to Cursor?', answer: 'If you work on larger projects with many files, Cursor\'s codebase awareness is a significant upgrade. If you mainly need autocomplete in VS Code, Copilot is simpler and cheaper.' },
      { question: 'Can I use both Cursor and Copilot?', answer: 'Cursor has built-in AI completions, so Copilot is redundant. Choose one based on whether you want a full AI IDE (Cursor) or an extension (Copilot).' },
    ]),

  vs('chatgpt-vs-copilot', 'coding', 'chatgpt', 'github-copilot', 'Depends on workflow',
    'ChatGPT is a conversational AI, while GitHub Copilot is an inline code completion tool. They serve different purposes in a developer\'s workflow.',
    'Use ChatGPT for learning, debugging, and architecture. Use Copilot for fast inline coding. Many developers use both daily.',
    ['Explains code in detail', 'Handles non-code tasks', 'Better for debugging', 'Architecture discussions'],
    ['Inline autocomplete', 'Learns your code style', 'Zero context switching', 'Works in your IDE'],
    'Explain what this regex does and suggest a more readable alternative: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/',
    [
      { question: 'Is Copilot better than ChatGPT for coding?', answer: 'They complement each other. Copilot is better for writing code fast. ChatGPT is better for understanding and debugging code. Most productive developers use both.' },
    ]),

  vs('wolfram-vs-chatgpt', 'math', 'wolfram', 'chatgpt', 'Wolfram for computation, ChatGPT for explanation',
    'Wolfram Alpha is a computational engine, while ChatGPT is a conversational AI. For math, they excel at different things.',
    'Wolfram Alpha is more accurate for symbolic math and graphing. ChatGPT is better at explaining concepts and word problems in plain language.',
    ['Precise symbolic computation', 'Step-by-step solutions', 'Graphing and visualization', 'Handles complex integrals'],
    ['Explains concepts clearly', 'Handles word problems', 'Conversational follow-ups', 'Free tier available'],
    'Find the eigenvalues and eigenvectors of the matrix [[4, 1], [2, 3]]. Show all steps.',
    [
      { question: 'Is Wolfram Alpha better than ChatGPT for math?', answer: 'Wolfram Alpha is more accurate for pure computation. ChatGPT is better when you need to understand the "why." Use Wolfram for answers, ChatGPT for learning.' },
    ]),

  vs('photomath-vs-symbolab', 'math', 'photomath', 'symbolab', 'Photomath for scanning, Symbolab for steps',
    'Photomath and Symbolab are the two most popular AI math solvers. Photomath uses camera scanning, while Symbolab focuses on detailed algebraic steps.',
    'Photomath is better for quick homework scanning. Symbolab is better for detailed step-by-step calculus and algebra.',
    ['Camera scan feature', 'Mobile-first design', 'Fast results', 'Great for K-12'],
    ['Detailed calculus steps', 'Practice problems', 'Covers university math', 'Symbolic computation'],
    'Find dy/dx for y = (3x² + 1)/(x - 2) using the quotient rule.',
    [
      { question: 'Photomath or Symbolab for college math?', answer: 'Symbolab is better for college-level calculus and linear algebra with more detailed steps. Photomath is better for quick homework checks and high school math.' },
    ]),

  vs('grammarly-vs-chatgpt', 'writing', 'grammarly', 'chatgpt', 'Grammarly for editing, ChatGPT for writing',
    'Grammarly and ChatGPT both help with writing but in fundamentally different ways. Grammarly edits; ChatGPT creates.',
    'Use Grammarly to polish existing text. Use ChatGPT to generate first drafts. Many writers use ChatGPT to write, then Grammarly to edit.',
    ['Real-time grammar checking', 'Browser extension', 'Tone detection', 'Plagiarism checker'],
    ['Generates content from scratch', 'Handles any writing task', 'Explains suggestions', 'More versatile'],
    'Improve this paragraph for clarity and professional tone: "We was thinking about maybe doing a launch next week but we havent finalized nothing yet."',
    [
      { question: 'Do I need both Grammarly and ChatGPT?', answer: 'They work well together. ChatGPT for drafting, Grammarly for polishing. If you only want one, ChatGPT is more versatile; Grammarly is better for pure editing.' },
    ]),

  vs('claude-vs-chatgpt-writing', 'writing', 'claude', 'chatgpt', 'Claude',
    'For writing specifically, Claude and ChatGPT are the top contenders. We compared them on essays, emails, creative writing, and professional content.',
    'Claude consistently produces more natural, human-sounding prose. ChatGPT is faster and more versatile across non-writing tasks.',
    ['More natural prose', 'Better at long-form content', 'Nuanced tone control', 'Less "AI-sounding"'],
    ['Faster generation', 'Better for brainstorming', 'More versatile', 'Larger user community'],
    'Write a professional apology email to a client for a delayed project delivery. Tone: sincere, accountable, solution-oriented.',
    [
      { question: 'Which AI writes more naturally?', answer: 'Most writers prefer Claude for natural-sounding text. ChatGPT can sound more generic. Run the same prompt on both with our compare tool to see the difference.' },
    ]),

  vs('deepseek-vs-chatgpt', 'coding', 'deepseek', 'chatgpt', 'Depends on use case',
    'DeepSeek has emerged as a powerful, cost-effective AI model. We compared it against ChatGPT for coding tasks using API benchmarks.',
    'DeepSeek offers comparable coding quality at a fraction of the cost. ChatGPT has a more polished interface and broader ecosystem.',
    ['Very low API cost', 'Strong reasoning', 'Good code generation', 'Open-weight model'],
    ['Polished user interface', 'Plugin ecosystem', 'Strong community', 'Consistent quality'],
    'Implement a binary search tree in Python with insert, search, and delete operations. Include unit tests.',
    [
      { question: 'Is DeepSeek as good as ChatGPT?', answer: 'DeepSeek matches ChatGPT on many coding benchmarks at much lower cost. For API usage, DeepSeek is excellent. For general use with a UI, ChatGPT is more convenient.' },
    ]),

  vs('jasper-vs-chatgpt', 'writing', 'jasper', 'chatgpt', 'Jasper for marketing, ChatGPT for general',
    'Jasper is a marketing-focused AI writer, while ChatGPT is a general-purpose assistant. For copywriting and content marketing, how do they compare?',
    'Jasper wins for marketing templates and brand voice. ChatGPT wins for versatility and value (especially with free tier).',
    ['Marketing templates built-in', 'Brand voice feature', 'Team collaboration', 'SEO mode'],
    ['More versatile', 'Better value', 'Handles any task', 'Larger model capabilities'],
    'Write 3 ad copy variations for a fitness app targeting busy professionals. Each under 50 words.',
    [
      { question: 'Is Jasper worth $39/month?', answer: 'Jasper is worth it for marketing teams producing high volumes of branded content. For individuals or small teams, ChatGPT at $20/month (or free) covers most copywriting needs.' },
    ]),

  vs('chatgpt-vs-claude-math', 'math', 'chatgpt', 'claude', 'ChatGPT',
    'Both ChatGPT and Claude handle math problems, but their approaches differ. We tested them on algebra, calculus, and word problems.',
    'ChatGPT is slightly better at setting up equations from word problems. Claude provides clearer conceptual explanations.',
    ['Better at word problems', 'Can generate practice problems', 'Faster responses', 'Good at arithmetic'],
    ['Clearer explanations', 'Better at proofs', 'More methodical steps', 'Good at conceptual questions'],
    'A rectangle has perimeter 40 cm and area 96 cm². Find its dimensions by setting up and solving equations.',
    [
      { question: 'ChatGPT or Claude for math homework?', answer: 'ChatGPT for solving problems quickly. Claude for understanding concepts deeply. For best results, use our compare tool to test both on your specific problem.' },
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
