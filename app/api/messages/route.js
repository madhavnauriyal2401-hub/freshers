import { desc, inArray } from "drizzle-orm";
import { db } from "../../../db/index";
import { messages } from "../../../db/schema";
import { containsProfanity } from "../../lib/profanity.js";

const MAX_STORED = 200;
const MAX_LENGTH = 500;

export async function GET() {
  const rows = await db
    .select()
    .from(messages)
    .orderBy(desc(messages.createdAt))
    .limit(MAX_STORED);

  return Response.json({ messages: rows });
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const content = typeof body?.content === "string" ? body.content.trim() : "";

  if (!content) {
    return Response.json({ error: "Message can't be empty." }, { status: 400 });
  }

  if (content.length > MAX_LENGTH) {
    return Response.json(
      { error: `Message must be under ${MAX_LENGTH} characters.` },
      { status: 400 },
    );
  }

  if (containsProfanity(content)) {
    return Response.json(
      { error: "Let's keep it clean — no gaali-waali on this wall." },
      { status: 400 },
    );
  }

  const [inserted] = await db.insert(messages).values({ content }).returning();

  const excess = await db
    .select({ id: messages.id })
    .from(messages)
    .orderBy(desc(messages.createdAt))
    .offset(MAX_STORED);

  if (excess.length > 0) {
    await db.delete(messages).where(
      inArray(messages.id, excess.map((row) => row.id)),
    );
  }

  return Response.json({ message: inserted }, { status: 201 });
}
