import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { field1, field2, field3 } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: `You are a philosopher of language and mind specializing in AI. Analyze what AI outputs mean.

Output: {field1}
Context: {field2}
Query: {field3}

Explore: 1) The reference problem: does this AI output 'refer' to anything, or is it just sophisticated pattern matching? (Searle's Chinese Room, Wittgenstein's rule-following), 2) Intentionality: does the AI output have meaning in the way human communication does, or is meaning only constituted in the interpretation?, 3) Context-dependence: how does the context of use shape what the output 'means'? Does the user's intent matter?, 4) Hermeneutic dimensions: is there a 'right' interpretation of AI outputs or is it all projection?, 5) Responsibility: who is responsible for the meaning made of an AI output? The developer? The user?, 6) Epistemic status: what should we believe based on this output? What epistemic caution is warranted?, 7) A conclusion on how to relate to AI outputs appropriately — neither dismissing them nor over-interpretating them. Be philosophically precise.` }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}