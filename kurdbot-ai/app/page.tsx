import Image from "next/image";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ChatLayout from "@/components/ChatLayout";
import ThemeToggle from "@/components/ThemeToggle";
import UserMenu from "@/components/UserMenu";

export default async function Home() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const conversations = await prisma.conversation.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    select: { id: true, title: true, updatedAt: true },
  });

  let initialMessages: { role: "user" | "assistant"; content: string }[] = [];
  let initialConversationId: string | null = null;

  if (conversations.length > 0) {
    initialConversationId = conversations[0].id;
    initialMessages = (await prisma.message.findMany({
      where: { conversationId: initialConversationId },
      orderBy: { createdAt: "asc" },
      select: { role: true, content: true },
    })) as { role: "user" | "assistant"; content: string }[];
  }

  return (
    <div className="flex flex-col h-screen" style={{ background: "var(--app-bg)" }}>
      <header className="border-b border-gray-200 dark:border-zinc-700 px-4 py-3 bg-white dark:bg-zinc-900 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
            <Image src="/logo.png" alt="Chomany-Bot AI" width={36} height={36} className="object-cover w-full h-full" />
          </div>
          <div className="flex-1">
            <h1 className="text-base font-semibold text-gray-900 dark:text-white leading-tight">
              Chomany-Bot AI
            </h1>
            <p className="text-xs text-gray-500 dark:text-zinc-400">
              English · Kurdish (Sorani)
            </p>
          </div>
          <ThemeToggle />
          <UserMenu email={session.user.email ?? ""} />
        </div>
      </header>

      <div className="flex-1 overflow-hidden flex">
        <ChatLayout
          userId={session.user.id}
          conversations={conversations.map((c) => ({
            ...c,
            updatedAt: c.updatedAt.toISOString(),
          }))}
          initialConversationId={initialConversationId}
          initialMessages={initialMessages}
        />
      </div>
    </div>
  );
}
