import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      include: { category: true },
      orderBy: { order_index: 'asc' },
    });
    return NextResponse.json(projects);
  } catch {
    return NextResponse.json({ error: 'فشل جلب المشاريع' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const project = await prisma.project.create({ data: body });
    return NextResponse.json(project, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'فشل إنشاء المشروع' }, { status: 500 });
  }
}
