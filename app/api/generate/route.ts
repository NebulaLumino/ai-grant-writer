import { NextRequest, NextResponse } from 'next/server';

let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        baseURL: 'https://api.deepseek.com/v1',
      });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { inputs } = await req.json();
    const orgName = inputs?.orgName || '';
    const mission = inputs?.mission || '';
    const projectDescription = inputs?.projectDescription || '';
    const requestedAmount = inputs?.requestedAmount || '';
    const grantorType = inputs?.grantorType || '';

    const prompt = `You are an expert grant writer. Create a comprehensive grant proposal budget and financial justification based on:

Organization: ${orgName}
Organization Mission: ${mission}
Project Description: ${projectDescription}
Requested Amount: $${requestedAmount}
Funder Type: ${grantorType || 'Not specified'}

Provide:
1. A complete project budget breakdown (personnel, supplies, travel, indirect costs, etc.)
2. Budget justification narrative explaining each line item
3. Organizational capacity statement (why this org is equipped to succeed)
4. Project outcome description and success metrics
5. Sustainability plan (how the project continues after funding)
6. Budget narrative connecting costs to project activities
7. Leverage statement (matching funds or in-kind contributions)

Use professional grant writing tone. Format clearly with sections and dollar amounts.`;

    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
