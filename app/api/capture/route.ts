import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const nomeCorretor = formData.get('nomeCorretor') as string;
    const whatsapp = formData.get('whatsapp') as string;
    const administradora = formData.get('administradora') as string;
    const contexto = formData.get('contexto') as string;
    const extratoPdf = formData.get('extratoPdf') as File | null;

    if (!nomeCorretor || !whatsapp || !administradora) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const WEBHOOK_URL = process.env.ZAPIER_WEBHOOK_URL;

    // If webhook is configured, relay the data
    if (WEBHOOK_URL) {
      const webhookData = new FormData();
      webhookData.append('nomeCorretor', nomeCorretor);
      webhookData.append('whatsapp', whatsapp);
      webhookData.append('administradora', administradora);
      webhookData.append('contexto', contexto || '');
      webhookData.append('timestamp', new Date().toISOString());
      if (extratoPdf) {
        webhookData.append('extratoPdf', extratoPdf);
      }

      const webhookRes = await fetch(WEBHOOK_URL, {
        method: 'POST',
        body: webhookData,
      });

      if (!webhookRes.ok) {
        console.error('Webhook relay failed:', webhookRes.status);
      }
    }

    // In production: also save to Supabase
    // const { data, error } = await supabase.from('capture_leads').insert({ ... });

    return NextResponse.json({
      success: true,
      message: 'Lead capturado com sucesso',
      data: {
        nomeCorretor,
        whatsapp,
        administradora,
        hasExtrato: !!extratoPdf,
        contexto: contexto || null,
        capturedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Capture API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno no servidor' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'Capture API — Cota Segura (Lead Intake)',
  });
}
