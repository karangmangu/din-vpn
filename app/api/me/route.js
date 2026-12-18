import { need } from '@/lib/auth';
export async function GET() {
  const [u, e] = await need(); if (e) return e;
  return Response.json(u);
}
