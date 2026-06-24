import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, body: messageBody } = body;

    if (!name || !email || !messageBody) {
      return NextResponse.json({ error: 'الحقول المطلوبة: الاسم، البريد، الرسالة' }, { status: 400 });
    }

    const message = await prisma.message.create({
      data: { name, email, subject: subject || '', body: messageBody },
    });

    return NextResponse.json({ success: true, id: message.id });
  } catch {
    return NextResponse.json({ error: 'حدث خطأ أثناء الإرسال' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const messages = await prisma.message.findMany({ orderBy: { created_at: 'desc' } });
    return NextResponse.json(messages);
  } catch {
    return NextResponse.json({ error: 'فشل جلب الرسائل' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id } = await req.json();
    const message = await prisma.message.update({
      where: { id },
      data: { is_read: true },
    });
    return NextResponse.json(message);
  } catch {
    return NextResponse.json({ error: 'فشل تحديث الرسالة' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    await prisma.message.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'فشل حذف الرسالة' }, { status: 500 });
  }
}
