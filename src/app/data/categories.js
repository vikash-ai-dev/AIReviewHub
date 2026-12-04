import {
  PenLine,
  Image,
  Video,
  Code2,
  AudioLines,
  Zap,
  BookOpen,
} from "lucide-react";

const categories = [
  {
    name: "Writing",
    description:
      "Discover AI tools for writing articles, improving grammar, summarizing text, and creating content.",
    icon: PenLine,
  },
  {
    name: "Image Generation",
    description:
      "Turn your ideas into images, illustrations, artwork, and designs using AI-powered image generation tools.",
    icon: Image,
  },
  {
    name: "Video",
    description:
      "Discover AI tools for generating videos, editing clips, creating animations, and producing engaging visual content.",
    icon: Video,
  },
  {
    name: "Coding",
    description:
      "Find AI tools that help you write code, debug errors, understand programming concepts, and improve development workflows.",
    icon: Code2,
  },
  {
    name: "Audio",
    description:
      "Explore AI tools for voice generation, speech-to-text transcription, music creation, and audio editing.",
    icon: AudioLines,
  },
  {
    name: "Productivity",
    description:
      "Save time and work smarter with AI tools for planning, organization, brainstorming, meeting notes, and everyday tasks.",
    icon: Zap,
  },
  {
    name: "Research",
    description:
      "Find citation-backed answers, analyze uploaded documents, and synthesize academic papers faster with AI research tools.",
    icon: BookOpen,
  },
];

export default categories;