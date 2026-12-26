import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const esc = (v: unknown) =>
    String(v ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

export async function POST(request: Request) {
    let body: Record<string, unknown>;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const assetsLink = typeof body.assetsLink === 'string' ? body.assetsLink.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
        return NextResponse.json({ error: 'Name, email and message are required.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
        console.error('RESEND_API_KEY is not set; contact form cannot send.');
        return NextResponse.json({ error: 'Email service is not configured.' }, { status: 503 });
    }

    try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const { data, error } = await resend.emails.send({
            from: 'WARA GFX Contact <onboarding@resend.dev>', // Default Resend testing domain
            to: ['abdullahishraqrafi@gmail.com'],
            subject: `New message from ${name}`,
            replyTo: email,
            html: `
        <h1>New Contact from Website</h1>
        <p><strong>Name:</strong> ${esc(name)}</p>
        <p><strong>Email:</strong> ${esc(email)}</p>
        <p><strong>Link:</strong> ${esc(assetsLink) || 'N/A'}</p>
        <p><strong>Message:</strong></p>
        <p>${esc(message)}</p>
      `,
        });

        if (error) {
            console.error('Resend error:', error);
            return NextResponse.json({ error: 'Message could not be sent.' }, { status: 502 });
        }

        return NextResponse.json({ ok: true, id: data?.id ?? null });
    } catch (err) {
        console.error('Contact form failed:', err);
        return NextResponse.json({ error: 'Message could not be sent.' }, { status: 500 });
    }
}
