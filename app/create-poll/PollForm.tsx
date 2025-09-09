// Simple poll creation form using Shadcn UI components
"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { createPoll } from "../../lib/createPoll";
import { useRouter } from "next/navigation";

export default function PollForm() {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const router = useRouter();

  const handleOptionChange = (idx: number, value: string) => {
    setOptions((prev) => prev.map((opt, i) => (i === idx ? value : opt)));
  };

  const addOptionField = () => {
    setOptions((prev) => [...prev, ""]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const filteredOptions = options.filter(Boolean);
    if (!question || filteredOptions.length < 2) return;
    const pollId = await createPoll(question, filteredOptions);
    if (pollId) {
      setQuestion("");
      setOptions(["", ""]);
      alert("Poll created successfully!");
      router.push("/polls");
    } else {
      alert("Failed to create poll. Please try again.");
    }
  };

  return (
    <form className="space-y-6 max-w-md mx-auto" onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Poll question"
        value={question}
  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuestion(e.target.value)}
        required
        className="mb-2"
      />
      {options.map((opt, idx) => (
        <Input
          key={idx}
          type="text"
          placeholder={`Option ${idx + 1}`}
          value={opt}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleOptionChange(idx, e.target.value)}
          required={idx < 2}
          className="mb-2"
        />
      ))}
      <Button type="button" variant="outline" onClick={addOptionField}>
        Add Option
      </Button>
      <Button type="submit" className="w-full">
        Create Poll
      </Button>
    </form>
  );
}
