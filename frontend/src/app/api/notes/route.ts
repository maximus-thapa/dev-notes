// import { NextResponse } from "next/server";

// const API_URL = process.env.API_URL || "http://backend:3000";

// export async function GET() {
//     const res = await fetch(`${API_URL}/notes`);
//     const data =  await res.json();
//     return NextResponse.json(data);
// }

// export async function POST(req: Request) {
//     const body = await req.json();

//     await fetch(`${API_URL}/notes`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//     })

//     return NextResponse.json({ success: true });
// }

import { NextResponse } from "next/server";

const API_URL = process.env.API_URL || "http://localhost:3000";

export async function GET() {
  const res = await fetch(`${API_URL}/notes`);
  const data = await res.json();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();

  await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return NextResponse.json({ success: true });
}
