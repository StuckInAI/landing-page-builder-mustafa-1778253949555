// Free AI integration using Hugging Face Inference API (no key needed for some models)
// Falls back to smart local responses if API is unavailable

const RESPONSES: Record<string, string[]> = {
  greeting: [
    'Hello! Welcome to NexaVibe. I\'m Nex, your AI-powered assistant. How can I help you today?',
    'Hey there! Great to meet you. Ask me anything about NexaVibe or our AI features!',
    'Hi! I\'m Nex. Ready to supercharge your digital experience!',
  ],
  pricing: [
    'We offer three plans: Free (always free!), Pro at $49/month with unlimited AI, and Enterprise at $199/month with dedicated models. All plans accept Stripe, PayPal, Apple Pay, Google Pay, and crypto!',
    'Our pricing is super transparent — Starter (free), Pro ($49/mo), Enterprise ($199/mo). No hidden fees, cancel anytime!',
  ],
  features: [
    'NexaVibe includes: AI-powered insights, lightning-fast performance (sub-50ms), enterprise security, advanced analytics, global CDN, and 24/7 support. Anything specific you\'d like to know?',
    'Our key features: integrated LLM chatbot, real-time analytics, 99.9% uptime SLA, 120+ country CDN, and SOC2 certified security.',
  ],
  ai: [
    'Our AI is powered by state-of-the-art large language models. The Pro plan includes unlimited AI chat, predictive analytics, and automation tools!',
    'NexaVibe\'s AI can analyze your data, automate workflows, generate content, and provide real-time business insights. Incredible, right?',
  ],
  leadership: [
    'Our leadership team is world-class! Visit the Leadership page to meet our CEO, CTO, and the visionaries steering NexaVibe to the future.',
    'Check out our Leadership page — we have an amazing team of industry veterans and innovators leading NexaVibe.',
  ],
  payment: [
    'We support Stripe, PayPal, Apple Pay, Google Pay, bank transfers, and cryptocurrency payments! Super flexible.',
    'Payment options: credit cards via Stripe, PayPal, Apple Pay, Google Pay, crypto (BTC/ETH), and wire transfer for Enterprise.',
  ],
  default: [
    'Great question! NexaVibe is built to solve exactly that. Would you like me to connect you with our team for a personalized demo?',
    'Interesting! Our platform can definitely help with that. Check out our features section or chat with our sales team for a custom solution.',
    'I\'d love to help more with that! For detailed questions, our expert team is available 24/7. Want me to set up a call?',
    'That\'s exactly what NexaVibe excels at! With our AI-powered platform, you can tackle this efficiently. Want to start a free trial?',
  ],
};

function getLocalResponse(input: string): string {
  const lower = input.toLowerCase();
  let category = 'default';

  if (/hello|hi|hey|greet/i.test(lower)) category = 'greeting';
  else if (/pric|plan|cost|cheap|expensive|pay|money|dollar|subscription/i.test(lower)) category = 'pricing';
  else if (/feature|capabilit|what can|what do/i.test(lower)) category = 'features';
  else if (/ai|artificial|intelligence|model|llm|gpt|bot/i.test(lower)) category = 'ai';
  else if (/leader|team|ceo|cto|founder|who/i.test(lower)) category = 'leadership';
  else if (/payment|stripe|paypal|crypto|bitcoin|apple pay|google pay/i.test(lower)) category = 'payment';

  const opts = RESPONSES[category];
  return opts[Math.floor(Math.random() * opts.length)];
}

export async function generateAIResponse(userInput: string): Promise<string> {
  try {
    // Use Hugging Face free inference (no key for public models)
    const response = await fetch(
      'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inputs: {
            text: `NexaVibe AI Assistant: ${userInput}`,
          },
          parameters: { max_new_tokens: 80 },
        }),
      }
    );

    if (!response.ok) throw new Error('API unavailable');

    const data = await response.json();
    const generated = data?.generated_text || data?.[0]?.generated_text;

    if (generated && typeof generated === 'string' && generated.trim().length > 0) {
      return generated.slice(0, 300);
    }

    throw new Error('Empty response');
  } catch {
    // Graceful fallback to smart local responses
    return new Promise((resolve) => {
      setTimeout(() => resolve(getLocalResponse(userInput)), 600 + Math.random() * 800);
    });
  }
}
