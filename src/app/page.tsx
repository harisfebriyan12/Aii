import { generateAdminMessage } from "@/ai/flows/generate-admin-message";
import ChatInterface from "@/components/chat-interface";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent } from "@/components/ui/card";
import { Info } from "lucide-react";

export default async function Home() {
  const adminMessage = await generateAdminMessage({
    topic: 'Selamat Datang',
    context: 'Pesan selamat datang yang ramah untuk pengguna yang baru saja membuka aplikasi obrolan.'
  });

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="bg-card border-b p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Obrolan Gemini</h1>
          <div className="text-sm text-muted-foreground">
            Model: <span className="font-semibold text-foreground">gemini-2.0-flash</span>
          </div>
        </div>
      </header>
      <main className="flex-1 overflow-hidden p-4">
        <div className="container mx-auto h-full">
            <Card className="h-full flex flex-col shadow-lg">
                <Alert className="m-4">
                  <Info className="h-4 w-4" />
                  <AlertTitle>Pesan dari administrator</AlertTitle>
                  <AlertDescription>
                    {adminMessage.message}
                  </AlertDescription>
                </Alert>
                <CardContent className="flex-1 overflow-hidden p-0 pb-4">
                    <ChatInterface />
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
