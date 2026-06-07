import { ai, MODEL } from "@/lib/ai";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { messages, conversationId } = await req.json();
  const userId = session.user.id;

  let convId: string = conversationId;

  if (!convId) {
    const conv = await prisma.conversation.create({
      data: { userId, title: "New Chat" },
    });
    convId = conv.id;
  }

  const completion = await ai.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: "system",
        content:
          "You are Chomany-Bot, a helpful AI assistant. Detect the user's language automatically. Reply in Kurdish (Sorani) if the user writes in Kurdish. Reply in English if the user writes in English. Be friendly and concise.",
      },
      ...messages,
    ],
  });

  const reply = completion.choices[0].message.content ?? "";

  const lastUserMsg = messages[messages.length - 1];

  // Set title from first user message when still default
  const conv = await prisma.conversation.findUnique({ where: { id: convId }, select: { title: true } });
  const titleUpdate = conv?.title === "New Chat" && lastUserMsg
    ? { title: (lastUserMsg.content as string).slice(0, 60) }
    : {};

  await prisma.message.createMany({
    data: [
      { userId, conversationId: convId, role: "user", content: lastUserMsg.content },
      { userId, conversationId: convId, role: "assistant", content: reply },
    ],
  });

  if (Object.keys(titleUpdate).length > 0) {
    await prisma.conversation.update({
      where: { id: convId },
      data: titleUpdate,
    });
  }

  return Response.json({ reply, conversationId: convId });
  } catch (err) {
    console.error("[chat error]", err);
    return Response.json({ error: err instanceof Error ? err.message : String(err) }, { status: 500 });
  }
}
