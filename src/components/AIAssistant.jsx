import React from "react";
import { Bot, Mail, Megaphone, SearchCheck, ShieldAlert, WandSparkles } from "lucide-react";
import Button from "./Button.jsx";
import Card from "./Card.jsx";

const prompts = [
  {
    label: "Summarize this material profile",
    icon: SearchCheck,
    response:
      "This profile describes a recurring non-hazardous material stream with useful operational data for Sales, Lab, and Plant review. Key acceptance factors are annual volume, intended plant, uploaded SDS, and chemistry values."
  },
  {
    label: "Identify missing fields",
    icon: WandSparkles,
    response:
      "Mock review: confirm SDS upload, lab report availability, contact phone, and any special handling notes. Missing items should trigger an automated customer reminder before Lab Review."
  },
  {
    label: "Flag potential quality risks",
    icon: ShieldAlert,
    response:
      "Potential risks to check: chlorine above 0.8%, high moisture reducing fuel value, ash impacts, sulfur level, inconsistent physical state, and plant-specific handling capacity."
  },
  {
    label: "Draft reminder email to customer",
    icon: Mail,
    response:
      "Subject: Additional information needed for your material profile. Please provide the missing SDS/lab information so Geocycle can continue the qualification review."
  },
  {
    label: "Generate marketing segment suggestion",
    icon: Megaphone,
    response:
      "Suggested segment: approved or near-approved customers with high annual volume, stable recurring material streams, and material types matching plant capacity."
  }
];

export default function AIAssistant({ selectedPrompt, setSelectedPrompt }) {
  const activePrompt = prompts.find((prompt) => prompt.label === selectedPrompt) ?? prompts[0];

  return (
    <Card className="sticky top-24 overflow-hidden">
      <div className="border-b border-slate-200 bg-brand-50 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">AI Assistant</h3>
            <p className="text-sm text-slate-600">Mock responses for MVP demonstration</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 p-5">
        {prompts.map((prompt) => {
          const Icon = prompt.icon;
          return (
            <Button
              key={prompt.label}
              variant={selectedPrompt === prompt.label ? "primary" : "secondary"}
              className="w-full justify-start text-left"
              onClick={() => setSelectedPrompt(prompt.label)}
            >
              <Icon size={17} />
              {prompt.label}
            </Button>
          );
        })}

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">Mock AI Response</p>
          <p className="text-sm leading-6 text-slate-700">{activePrompt.response}</p>
        </div>
      </div>
    </Card>
  );
}
