import { NextRequest, NextResponse } from 'next/server'
import { getSettings, addWaitlistSignup } from '@/lib/store'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const settings = await getSettings()
    const response = NextResponse.json({
      waitlistActive: settings.active,
      countdownTarget: settings.countdownTarget || null,
      audioPath: settings.audioPath || '/bg_track.mp3',
      lockVersion: settings.lockVersion || 1,
      lockTitle: settings.lockTitle || 'DROP LOCKED',
      lockMessage: settings.lockMessage || '',
    })
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate')
    response.headers.set('CDN-Cache-Control', 'no-store')
    return response
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json({
      waitlistActive: false,
      countdownTarget: null,
      audioPath: '/bg_track.mp3',
      lockVersion: 1,
      lockTitle: 'DROP LOCKED',
      lockMessage: 'Join the waitlist for early access.',
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'CDN-Cache-Control': 'no-store',
      },
    })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, email, phoneNumber } = body

    if (!firstName || !email || !phoneNumber) {
      return NextResponse.json(
        { error: 'First name, email, and phone number are required' },
        { status: 400 }
      )
    }

    const result = await addWaitlistSignup({ firstName, email, phoneNumber })
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    return NextResponse.json(
      { success: true, message: 'Joined waitlist successfully!' },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error joining waitlist:', error)
    return NextResponse.json(
      { error: 'Failed to join waitlist. Please try again.' },
      { status: 500 }
    )
  }
}
