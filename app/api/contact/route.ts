import { NextResponse } from 'next/server'

interface ContactRequestBody {
  name?: unknown
  email?: unknown
  subject?: unknown
  projectType?: unknown
  message?: unknown
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactRequestBody
    const name = typeof body.name === 'string' ? body.name.trim() : ''
    const email = typeof body.email === 'string' ? body.email.trim() : ''
    const subject =
      typeof body.subject === 'string'
        ? body.subject.trim()
        : typeof body.projectType === 'string'
          ? body.projectType.trim()
          : ''
    const message = typeof body.message === 'string' ? body.message.trim() : ''

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: 'Please enter your name.' },
        { status: 400 },
      )
    }

    if (!EMAIL_PATTERN.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 },
      )
    }

    if (message.length < 6) {
      return NextResponse.json(
        { ok: false, error: 'Please add a short note about your project or space.' },
        { status: 400 },
      )
    }

    console.info('[contact-brief]', {
      name,
      email,
      subject: subject || 'General Inquiry',
      messagePreview: message.slice(0, 160),
      receivedAt: new Date().toISOString(),
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 },
    )
  }
}
