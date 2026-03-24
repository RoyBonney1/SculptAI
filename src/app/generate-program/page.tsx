"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SendIcon } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useUser } from "@clerk/nextjs";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const GenerateWorkoutPlan = () => {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    [],
  );
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [planReady, setPlanReady] = useState(false);
  const { user, isLoaded } = useUser();
  const router = useRouter();

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationHistory: updatedMessages }),
    });

    const data = await res.json();
    setMessages([...updatedMessages, { role: "model", content: data.message }]);

    if (data.message.includes("[READY]")) {
      setPlanReady(true);
    }

    setIsLoading(false);
  };

  const handleSave = async () => {
    const cleanHistory = messages.slice(-10).map((msg) => ({
      ...msg,
      content: msg.content.replace("[READY]", "").trim(),
    }));

    const res = await fetch("/api/save-program", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversationHistory: cleanHistory, id: user?.id }),
    });

    if (res.ok) {
      toast.success("Plan generated!", {
        description: "Your personalized workout plan is ready.",
        duration: 3000,
        onDismiss: () => router.push("/dashboard"),
        onAutoClose: () => router.push("/dashboard"),
      });
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto px-4 py-24">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Generate Your Program</h1>
        <p className="text-muted-foreground mt-1">
          Chat with your AI coach to build your personalized plan.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-4 pb-4">
        {messages.length === 0 && (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-muted-foreground text-sm">
              Start by telling your coach your fitness goals.
            </p>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-sm px-4 py-3 rounded-2xl text-sm ${
                msg.role === "user"
                  ? "text-white rounded-br-sm"
                  : "bg-white border rounded-bl-sm"
              }`}
              style={
                msg.role === "user"
                  ? { background: "#2D6A4F" }
                  : { borderColor: "rgba(149,213,178,0.3)" }
              }
            >
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div
              className="bg-white border px-4 py-3 rounded-2xl rounded-bl-sm text-sm text-muted-foreground"
              style={{ borderColor: "rgba(149,213,178,0.3)" }}
            >
              Thinking...
            </div>
          </div>
        )}
      </div>

      <div
        className="flex gap-3 pt-4 border-t"
        style={{ borderColor: "rgba(149,213,178,0.2)" }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Tell your coach your goals..."
          rows={1}
          className="flex-1 resize-none rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-1 bg-background"
          style={{
            borderColor: "rgba(149,213,178,0.3)",
          }}
        />
        <Button
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className="rounded-xl px-4"
          style={{ background: "#2D6A4F", color: "#fff" }}
        >
          <SendIcon size={16} />
        </Button>
      </div>

      {planReady && <Button onClick={handleSave}>Generate Plan </Button>}
    </div>
  );
};

export default GenerateWorkoutPlan;
