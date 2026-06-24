import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const { name, slug } = await req.json();
    const category = await prisma.category.update({
      where: { id },
      data: { name, slug },
    });
    return NextResponse.json(category);
  } catch {
    return NextResponse.json({ error: 'فشل تعديل الفئة' }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await prisma.category.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'فشل حذف الفئة' }, { status: 500 });
  }
}
