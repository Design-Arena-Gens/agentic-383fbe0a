import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (typeof email !== "string" || typeof password !== "string") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const domainAllowed = /@crown-iims\.com$/i.test(email);
  const passwordOk = password.length >= 8; // simple check for demo

  if (!domainAllowed) {
    return NextResponse.json(
      { error: "Access restricted to Crown IIMS accounts" },
      { status: 401 }
    );
  }

  if (!passwordOk) {
    return NextResponse.json(
      { error: "Incorrect email or password" },
      { status: 401 }
    );
  }

  // Simulate processing latency
  await new Promise((r) => setTimeout(r, 500));

  return NextResponse.json({ ok: true });
}
