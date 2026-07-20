import type { Handler, HandlerEvent } from '@netlify/functions'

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

async function callOpenAI(prompt: string, model: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error('No API key')

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1000,
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`OpenAI error: ${err}`)
  }

  const data = await res.json()
  return data.choices[0].message.content
}

function getDemoResponse(scenarioId: string, toolId: string, prompt: string): string {
  const scenarioResponses = DEMO_RESPONSES[scenarioId]
  if (scenarioResponses?.[toolId]) {
    return scenarioResponses[toolId]
  }
  return `[Demo response for ${TOOL_NAMES[toolId] || toolId}]\n\nPrompt received: "${prompt.slice(0, 100)}${prompt.length > 100 ? '...' : ''}"\n\nThis is a sample response. Configure OPENAI_API_KEY in Netlify for live AI results.`
}

export const handler: Handler = async (event: HandlerEvent) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      },
      body: '',
    }
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) }
  }

  try {
    const body: CompareRequest = JSON.parse(event.body || '{}')
    const { prompt, scenarioId, toolIds } = body

    if (!prompt || !toolIds?.length) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'prompt and toolIds are required' }),
      }
    }

    const hasApiKey = !!process.env.OPENAI_API_KEY
    const results: CompareResult[] = []

    for (const toolId of toolIds.slice(0, 3)) {
      const start = Date.now()
      let output: string
      let demo = true

      if (hasApiKey && (toolId === 'chatgpt' || toolId === 'claude')) {
        try {
          output = await callOpenAI(prompt, 'gpt-4o-mini')
          demo = false
        } catch {
          output = getDemoResponse(scenarioId, toolId, prompt)
        }
      } else {
        // Simulate realistic latency for demo mode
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

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        results,
        demoMode: results.every((r) => r.demo),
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
