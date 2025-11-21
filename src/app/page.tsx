import AuthGuard from '@/components/auth/auth-guard';
import ChatView from '@/components/chat/chat-view';

export default function Home() {
  return (
    <AuthGuard>
      <main className="h-screen flex flex-col">
        <ChatView />
      </main>
    </AuthGuard>
  );
}
