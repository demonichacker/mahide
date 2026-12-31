import { NextRequest, NextResponse } from 'next/server'
import { isAdminAuthenticated } from '@/lib/admin-auth'
import { getSettings, updateSettings, getWaitlistSignups } from '@/lib/store'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const isAdmin = await isAdminAuthenticated()
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const [settings, signups] = await Promise.all([getSettings(), getWaitlistSignups()])

    return NextResponse.json({
      ...settings,
      signupCount: signups.length,
    })
  } catch (error) {
    console.error('Error fetching admin settings:', error)
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const isAdmin = await isAdminAuthenticated()
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const updated = await updateSettings({
      active: typeof body.active === 'boolean' ? body.active : undefined,
      bypassPassword: typeof body.bypassPassword === 'string' ? body.bypassPassword : undefined,
      countdownTarget: typeof body.countdownTarget === 'string' ? body.countdownTarget : undefined,
      audioPath: typeof body.audioPath === 'string' ? body.audioPath : undefined,
      lockTitle: typeof body.lockTitle === 'string' ? body.lockTitle : undefined,
      lockMessage: typeof body.lockMessage === 'string' ? body.lockMessage : undefined,
    })

    return NextResponse.json({ success: true, settings: updated })
  } catch (error) {
    console.error('Error updating settings:', error)
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  return PUT(request)
}
