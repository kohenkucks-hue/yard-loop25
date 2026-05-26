export const dynamic = 'force-dynamic'
import { NextResponse } from 'next/server'
import { uploadPublicBlob } from '../../lib/blobJson'

const DEFAULT_PASSWORD = 'Kohenmichael2!'
function getPassword() { return process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD }

function safeName(name='upload') {
  return String(name).replace(/[^a-zA-Z0-9._-]/g, '-').slice(0, 120)
}

export async function POST(req) {
  const pass = req.headers.get('x-admin-password')
  if (pass !== getPassword()) return NextResponse.json({ error: 'Wrong admin password.' }, { status: 401 })
  try {
    const form = await req.formData()
    const file = form.get('file')
    if (!file) return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 })
    const blob = await uploadPublicBlob(`yard-loop/uploads/${Date.now()}-${safeName(file.name)}`, file)
    return NextResponse.json({ url: blob.url, pathname: blob.pathname })
  } catch(e) {
    return NextResponse.json({ error: 'Upload failed: ' + e.message }, { status: 500 })
  }
}
