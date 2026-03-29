import { runMoneyMentorAgent } from '../../../../Track9_AI_Money_Mentor/agent';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    return runMoneyMentorAgent(messages);
  } catch (error) {
    console.error('Error in agent route:', error);
    return new Response(JSON.stringify({ error: 'Failed to process request' }), { status: 500 });
  }
}
