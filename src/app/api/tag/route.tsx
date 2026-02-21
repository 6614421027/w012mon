import { NextResponse } from 'next/server';
import {prisma} from '../../../../lib/prisma';


export async function GET() {
  const items = await prisma.tag.findMany();
    return new NextResponse(JSON.stringify(items), {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Content-Type': 'application/json',
    },
  });
}


export async function POST(request: Request) {
  const body = await request.json();
  const newItem = await prisma.tag.create({
    data: {
      tag_name: body.tag_name,
    },
  });
  return NextResponse.json(newItem, { status: 201 });
}
