import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'Texto inválido' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OPENAI_API_KEY não configurada no .env.local' },
        { status: 500 }
      );
    }

    const response = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini-tts',
        voice: 'shimmer', // Voz feminina aguda, leve e brilhante
        input: text,
        instructions:
          'Fale em português do Brasil com sotaque paulista neutro e natural. Use uma voz feminina jovem, aguda, sorridente, calorosa e muito entusiasmada, como uma recepcionista acolhedora anunciando uma boa notícia em um evento de beleza e bem-estar.',
        response_format: 'mp3',
        speed: 1.05, // Levemente dinâmica e animada
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Erro OpenAI TTS:', response.status, errorText);
      return NextResponse.json(
        { error: 'Falha ao gerar áudio na OpenAI' },
        { status: response.status }
      );
    }

    const audioBuffer = Buffer.from(await response.arrayBuffer());

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('Erro na rota /api/tts:', error);
    return NextResponse.json({ error: 'Erro interno ao gerar TTS' }, { status: 500 });
  }
}