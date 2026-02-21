import { NextResponse } from 'next/server';
import {prisma} from '../../../../lib/prisma';


export async function GET() {
  const items = await prisma.community.findMany();
  return NextResponse.json(items);
}


export async function POST(request: Request) {
  const body = await request.json();
  const newItem = await prisma.community.create({
    data: {
      name: body.name,
      location: body.location,
      district: body.district,
      province: body.province,
    },
  });
  return NextResponse.json(newItem, { status: 201 });
}
