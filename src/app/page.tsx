import ChatInterface from "@/components/chat-interface";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="bg-card border-b p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">ICODEX</h1>
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-1 overflow-hidden p-4">
        <div className="container mx-auto h-full">
            <Card className="h-full flex flex-col shadow-lg">
                <CardContent className="flex-1 overflow-hidden p-0 py-4">
                    <ChatInterface />
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
