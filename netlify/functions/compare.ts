import type { Handler, HandlerEvent } from '@netlify/functions'
import {
  buildCookieHeader,
  consumeRateLimit,
  DAILY_LIMIT,
  getRateLimitStatus,
  resolveUserId,
} from './lib/rateLimit'

interface CompareRequest {
  prompt: string
  scenarioId: string
  toolIds: string[]
}

interface CompareResult {
  toolId: string
  toolName: string
  output: string
  latencyMs: number
  demo: boolean
}

interface AIConfig {
  apiKey: string
  baseUrl: string
  model: string
  provider: 'deepseek' | 'openai'
}

const TOOL_NAMES: Record<string, string> = {
  chatgpt: 'ChatGPT',
  claude: 'Claude',
  gemini: 'Gemini',
  cursor: 'Cursor',
  'github-copilot': 'GitHub Copilot',
  grammarly: 'Grammarly',
  jasper: 'Jasper',
  wolfram: 'Wolfram Alpha',
  photomath: 'Photomath',
  symbolab: 'Symbolab',
  midjourney: 'Midjourney',
  dalle: 'DALL·E 3',
  ideogram: 'Ideogram',
}

/** Tools that support live text generation (image tools stay in demo mode). */
const LIVE_TEXT_TOOLS = new Set([
  'chatgpt', 'claude', 'gemini', 'cursor', 'github-copilot',
  'grammarly', 'jasper', 'wolfram', 'photomath', 'symbolab',
])

const TOOL_SYSTEM_PROMPTS: Record<string, string> = {
  chatgpt: 'You are ChatGPT by OpenAI. Be helpful, clear, and well-structured. Provide practical, actionable answers.',
  claude: 'You are Claude by Anthropic. Write in a natural, thoughtful tone. Be concise but thorough.',
  gemini: 'You are Gemini by Google. Be fast and direct. Include relevant facts when helpful.',
  cursor: 'You are an AI coding assistant inside the Cursor editor. Focus on clean, production-ready code with brief explanations.',
  'github-copilot': 'You are GitHub Copilot. Provide concise inline code suggestions with minimal commentary.',
  grammarly: 'You are Grammarly. Focus on grammar, clarity, tone, and writing quality. Suggest improvements.',
  jasper: 'You are Jasper AI. Write compelling marketing copy with strong hooks and clear CTAs.',
  wolfram: 'You are Wolfram Alpha. Provide precise mathematical solutions with step-by-step work.',
  photomath: 'You are Photomath. Solve math problems with clear numbered steps, as if scanned from a textbook.',
  symbolab: 'You are Symbolab. Show detailed symbolic math solutions with each transformation step.',
}

const DEMO_RESPONSES: Record<string, Record<string, string>> = {
  coding: {
    chatgpt: `Here's a Python palindrome checker with error handling:

\`\`\`python
def is_palindrome(s: str) -> bool:
    """
    Check if a string is a palindrome.
    Ignores case and non-alphanumeric characters.

    Args:
        s: Input string to check.

    Returns:
        True if palindrome, False otherwise.

    Raises:
        TypeError: If input is not a string.
    """
    if not isinstance(s, str):
        raise TypeError(f"Expected str, got {type(s).__name__}")

    cleaned = ''.join(c.lower() for c in s if c.isalnum())
    return cleaned == cleaned[::-1]

# Examples
print(is_palindrome("A man, a plan, a canal: Panama"))  # True
print(is_palindrome("race a car"))  # False
\`\`\`

Time complexity: O(n) | Space: O(n)`,
    claude: `def is_palindrome(text: str) -> bool:
    """Return True if text reads the same forwards and backwards."""
    if not isinstance(text, str):
        raise TypeError("Input must be a string")

    normalized = "".join(ch.lower() for ch in text if ch.isalnum())
    return normalized == normalized[::-1]

# Test cases
assert is_palindrome("racecar") == True
assert is_palindrome("hello") == False
assert is_palindrome("A man, a plan, a canal: Panama") == True`,
    cursor: `// Cursor would generate this directly in your editor:

function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

// With TypeScript types and Jest tests auto-generated
// Tab to accept inline suggestion ⚡`,
    'github-copilot': `// Copilot inline suggestion:
bool IsPalindrome(string s)
{
    var cleaned = new string(s
        .Where(char.IsLetterOrDigit)
        .Select(char.ToLower)
        .ToArray());
    return cleaned.SequenceEqual(cleaned.Reverse());
}`,
  },
  writing: {
    chatgpt: `Subject: Unable to Attend — [Meeting Name]

Hi [Name],

Thank you for the invitation. Unfortunately, I won't be able to attend [meeting name] on [date] due to a prior commitment.

I'd appreciate a summary of key decisions afterward, or I'm happy to connect briefly at another time if my input is needed.

Best regards,
[Your Name]`,
    claude: `Hi [Name],

Thanks for including me in the [meeting] invite. I have a conflict on [date] and won't be able to join.

If there are specific topics where you'd like my input, I'm glad to share thoughts async beforehand or catch up afterward.

Thanks for understanding,
[Your Name]`,
    grammarly: `✓ Grammar Score: 98/100
✓ Tone: Professional, assertive
✓ Clarity: Excellent
✓ Word count: 47 words

Suggested email ready to send. Tone adjusted from "apologetic" to "professional and direct" — maintains politeness without over-apologizing.`,
    jasper: `Subject Line A/B Options:
• "Scheduling conflict — [Meeting Name] on [Date]"
• "Unable to join [Date] — happy to follow up async"

Body (Brand Voice: Professional Startup):
"Hey [Name] — appreciate the invite. I've got a hard conflict on [date] and won't make it. Happy to review notes after or jump on a quick 10-min call if you need my take on [topic]. Cheers, [Name]"`,
  },
  math: {
    wolfram: `Input: d/dx (3x² + 2x - 5)

Step-by-step solution:
  d/dx(3x²) = 6x
  d/dx(2x) = 2
  d/dx(-5) = 0

Result: 6x + 2

Plot: [parabola with slope field visualization]`,
    chatgpt: `To find the derivative of f(x) = 3x² + 2x - 5:

**Step 1:** Apply the power rule to each term.
- d/dx(3x²) = 3 · 2x¹ = 6x
- d/dx(2x) = 2
- d/dx(-5) = 0 (constant rule)

**Step 2:** Combine terms.
f'(x) = 6x + 2

**Verify:** At x=1, slope = 8. The tangent line at (1, 0) has equation y = 8x - 8.`,
    photomath: `📸 Scan detected: Polynomial derivative

f(x) = 3x² + 2x - 5

Step 1: 3x² → 6x (power rule: 3×2=6, reduce exponent)
Step 2: 2x → 2 (linear term)
Step 3: -5 → 0 (constant)

Answer: f'(x) = 6x + 2 ✓

[Practice similar problems →]`,
    symbolab: `\\frac{d}{dx}\\left(3x^2 + 2x - 5\\right)

= \\frac{d}{dx}(3x^2) + \\frac{d}{dx}(2x) + \\frac{d}{dx}(-5)

= 6x + 2 + 0

= 6x + 2`,
  },
  image: {
    midjourney: `🎨 Prompt processed with --style raw --ar 16:9

[Generated image: Minimalist wireless earbuds on white marble, soft diffused natural light from left, shallow depth of field, product photography aesthetic, clean e-commerce composition]

Style: Photorealistic product shot
Quality: ★★★★★
Generation time: ~45s`,
    dalle: `✅ Image generated successfully

Prompt adherence: High
Style: Clean product photography
Resolution: 1024×1024

[Image: White wireless earbuds placed diagonally on light marble surface, soft shadows, neutral background, professional e-commerce lighting]`,
    ideogram: `🖼️ Generated with Ideogram 2.0

Text rendering: N/A (no text in prompt)
Style: Product photography
Quality score: 94/100

[Image: Minimalist earbud product shot on marble, natural lighting, centered composition]`,
    gemini: `🎨 Imagen 3 output:

Created a product photo matching your description:
- Subject: Wireless earbuds (white, modern design)
- Surface: Marble with subtle veining
- Lighting: Soft natural, left-side key light
- Style: E-commerce ready, clean background

[Image generated — 1024×1024]`,
  },
}

function getAIConfig(): AIConfig | null {
  // DeepSeek takes priority when configured
  if (process.env.DEEPSEEK_API_KEY) {
    return {
      apiKey: process.env.DEEPSEEK_API_KEY,
      baseUrl: process.env.DEEPSEEK_API_BASE || 'https://api.deepseek.com',
      model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
      provider: 'deepseek',
    }
  }

  if (process.env.OPENAI_API_KEY) {
    return {
      apiKey: process.env.OPENAI_API_KEY,
      baseUrl: process.env.OPENAI_API_BASE || 'https://api.openai.com/v1',
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      provider: 'openai',
    }
  }

  return null
}

async function callChatAPI(
  prompt: string,
  config: AIConfig,
  systemPrompt?: string,
): Promise<string> {
  const base = config.baseUrl.replace(/\/$/, '')
  const url = base.endsWith('/v1') ? `${base}/chat/completions` : `${base}/chat/completions`

  const messages: { role: string; content: string }[] = []
  if (systemPrompt) {
    messages.push({ role: 'system', content: systemPrompt })
  }
  messages.push({ role: 'user', content: prompt })

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: config.model,
      messages,
      max_tokens: 1500,
      temperature: 0.7,
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`${config.provider} API error (${res.status}): ${err}`)
  }

  const data = await res.json()
  return data.choices?.[0]?.message?.content || 'No response generated.'
}

function getDemoResponse(scenarioId: string, toolId: string, prompt: string): string {
  const scenarioResponses = DEMO_RESPONSES[scenarioId]
  if (scenarioResponses?.[toolId]) {
    return scenarioResponses[toolId]
  }
  return `[Demo response for ${TOOL_NAMES[toolId] || toolId}]\n\nPrompt received: "${prompt.slice(0, 100)}${prompt.length > 100 ? '...' : ''}"\n\nThis is a sample response. Configure DEEPSEEK_API_KEY or OPENAI_API_KEY in Netlify for live AI results.`
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
}

function responseHeaders(setCookie?: string): Record<string, string> {
  const headers: Record<string, string> = {
    ...CORS_HEADERS,
    'Content-Type': 'application/json',
  }
  if (setCookie) {
    headers['Set-Cookie'] = setCookie
  }
  return headers
}

export const handler: Handler = async (event: HandlerEvent) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: CORS_HEADERS,
      body: '',
    }
  }

  const { userId, isNew } = resolveUserId(event)
  const setCookie = isNew ? buildCookieHeader(userId) : undefined

  if (event.httpMethod === 'GET') {
    const status = await getRateLimitStatus(userId)
    return {
      statusCode: 200,
      headers: responseHeaders(setCookie),
      body: JSON.stringify({
        remainingUses: status.remaining,
        dailyLimit: status.limit,
        used: status.used,
      }),
    }
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  try {
    const rateLimit = await getRateLimitStatus(userId)
    if (!rateLimit.allowed) {
      return {
        statusCode: 429,
        headers: responseHeaders(setCookie),
        body: JSON.stringify({
          error: `Daily limit reached. You can run ${DAILY_LIMIT} AI comparisons per day. Try again tomorrow.`,
          remainingUses: 0,
          dailyLimit: DAILY_LIMIT,
          used: rateLimit.used,
        }),
      }
    }

    const body: CompareRequest = JSON.parse(event.body || '{}')
    const { prompt, scenarioId, toolIds } = body

    if (!prompt || !toolIds?.length) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'prompt and toolIds are required' }),
      }
    }

    const aiConfig = getAIConfig()
    const results: CompareResult[] = []

    for (const toolId of toolIds.slice(0, 3)) {
      const start = Date.now()
      let output: string
      let demo = true

      const canUseLive = aiConfig && LIVE_TEXT_TOOLS.has(toolId) && scenarioId !== 'image'

      if (canUseLive) {
        try {
          const systemPrompt = TOOL_SYSTEM_PROMPTS[toolId]
          output = await callChatAPI(prompt, aiConfig, systemPrompt)
          demo = false
        } catch {
          output = getDemoResponse(scenarioId, toolId, prompt)
        }
      } else {
        await new Promise((r) => setTimeout(r, 400 + Math.random() * 800))
        output = getDemoResponse(scenarioId, toolId, prompt)
      }

      results.push({
        toolId,
        toolName: TOOL_NAMES[toolId] || toolId,
        output,
        latencyMs: Date.now() - start,
        demo,
      })
    }

    const usage = await consumeRateLimit(userId)

    return {
      statusCode: 200,
      headers: responseHeaders(setCookie),
      body: JSON.stringify({
        results,
        demoMode: results.every((r) => r.demo),
        provider: aiConfig?.provider || null,
        remainingUses: usage.remaining,
        dailyLimit: usage.limit,
        used: usage.used,
      }),
    }
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: err instanceof Error ? err.message : 'Internal server error',
      }),
    }
  }
}
