import { NextRequest, NextResponse } from 'next/server'
import { getSettings } from '@/lib/store'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json()

    if (!password) {
      return NextResponse.json({ success: false, error: 'Password is required' }, { status: 400 })
    }

    const settings = await getSettings()
    const correctPassword = settings.bypassPassword || 'admin'

    if (password === correctPassword) {
      return NextResponse.json({
        success: true,
        lockVersion: settings.lockVersion || 1,
      })
    }

    return NextResponse.json({ success: false, error: 'Incorrect password' }, { status: 400 })
  } catch (error) {
    console.error('Error verifying waitlist bypass password:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
