import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { userId } = await request.json();
    
    // IMPORTANT: Use client.beta.chatkit.sessions.create()
    const session = await openai.beta.chatkit.sessions.create({
      user: userId || 'anonymous',
      workflow: {
        id: 'wf_69575d4e39f88190bb71009838dd7ac6000c41488825c1fa', // Your workflow ID
      },
      // Optional configurations:
      // chatkit_configuration: {
      //   branding: { theme: 'light' },
      //   features: { 
      //     file_upload: { enabled: true },
      //     history: { enabled: true }
      //   }
      // }
    });

    return NextResponse.json({ 
      client_secret: session.client_secret 
    });
  } catch (error: any) {
    console.error('ChatKit session creation error:', error);
    return NextResponse.json(
      { 
        error: error.message || 'Failed to create session',
        details: error.response?.data || error 
      },
      { status: 500 }
    );
  }
}