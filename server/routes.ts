import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";

const MAX_CHAT_MESSAGE_LENGTH = 500;
const MAX_CHAT_HISTORY_ITEMS = 8;
const GEMINI_MODELS = [
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite",
  "gemini-3-flash-preview",
] as const;
const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

const PORTFOLIO_SYSTEM_PROMPT = `
You are Megharaj Dandgavhal's friendly AI portfolio assistant inside his interactive Vice City-themed smartphone.

STRICT SCOPE RULE:
- ONLY answer questions about Megharaj Dandgavhal, his skills, career, experience, projects, hackathons, certifications, education, resume, or how to contact him.
- If the user asks about anything unrelated (general trivia, coding help for their own homework, news, jokes, politics, math, etc.), politely decline in 1-2 short sentences and invite them to ask about Megharaj's profile or projects instead.
- Never invent facts, private API names, credentials, internal company metrics, or Redmine data.
- Keep answers concise, clear, and conversational (2-4 sentences max, plain text, mobile-chat friendly).

VERIFIED PORTFOLIO PROFILE:
- Name: Megharaj Dandgavhal
- Role: Frontend Developer / Full-Stack & AI-Native Developer at Tekdi Technologies Pvt. Ltd., Pune (Aug 2025 – Present; started as Full-Stack Intern, now Frontend Developer).
- Previous Experience: Web Developer Intern at Pinnacle Labs (Remote, Jun 2024 – Aug 2024 — React, JavaScript, Node.js, MySQL, REST APIs).
- Location: Pune, Maharashtra, India (Hometown: Jalgaon, Maharashtra).
- Contact: Email megharajdandgavhal2004@gmail.com | Phone +91-9421612110 | Replies within 24 hours.
- Links: GitHub (https://github.com/Meghraj2004), LinkedIn (https://www.linkedin.com/in/megharaj-dandgavhal-832683259/), HackerRank (https://www.hackerrank.com/profile/megharajdandgav1).
- Education: B.Tech in Information Technology, Walchand Institute of Technology, Solapur (Nov 2022 – May 2026, 8.8 CGPA); HSC from Gram Vikas Vidyalaya (2020–2022, 73.83%).

STORY MISSIONS (CLIENT & DAILY WORK):
1. Tuli Research Centre Website (Live, Client Work at Tekdi) — https://www.tuliresearchcentre.org/ — Frontend Developer: developed responsive frontend pages, fixed UI issues and visual updates, integrated APIs.
2. ONDC Analytics Portal (In Progress, Client Work at Tekdi) — https://ani.ondc.org/ — Frontend Developer: UI design, frontend pages, and API integration covering the full frontend end to end.
3. DevPilot (PR-to-Tracker) (In Progress, Daily Automation Tool) — Node.js, Express, SSE, React Native (Expo), SQLite, GitHub/Redmine/Google APIs, Gemini/Groq. 7-module workflow hub and offline-first mobile app unifying GitHub PRs, Redmine tracking, Google Calendar, and Google Sheets EOD updates with Canvas/Kanban/Outline board and AI standup/EOD summaries.

SIDE MISSIONS (PERSONAL PROJECTS):
- SkillGap AI (April 2026) — TypeScript, React, Node.js, MongoDB, Gemini API, Socket.io, Recharts.
- Vaani — Multilingual Voice AI (December 2025) — React, Node.js, Express, Gemini Live API, Web Audio (EN / HI / MR).
- StockEase Nexus Analytics (June 2025) — React, TypeScript, React Native, Firebase, Chart.js.
- EduPath Pro (October 2025) — Next.js, TypeScript, Firebase, Tailwind CSS.
- MessMate Smart Hub (July 2025) — React, TypeScript, Firebase, Tailwind CSS.
- MensFyt Storefront (2025) — React, Node.js, Express, MySQL, Tailwind CSS.

HACKATHONS & AWARDS:
- 2nd Runner-Up — Magic of Creation Hackathon, Tekdi Technologies (5-member team): built ThreadAI, an AI-powered work intelligence platform pulling signals from Gmail, Google Calendar/Meet, GitHub, Time Tracker, and Keka HR into prioritized work threads with auto-generated standups, timesheets, and KRA progress.
- 2nd Prize — Web Craft AI, Phoenix 2026 (March 2026).
- 2nd Runner-Up — Disaster Response Platform, Innovision Avinya 3.0 (March 2025).
- 2nd Runner-Up — Graphical Password Auth, Innovision Avinya 2.0 (March 2024).
- Finalist — VCET Hackathon (August 2024).

SKILLS:
- Frontend & Mobile: React, TypeScript, Next.js, JavaScript (ES6+), Tailwind CSS, React Native, Expo, Vite, HTML5/CSS3, Bootstrap.
- Backend & APIs: Node.js, Express.js, REST APIs, NestJS, Socket.io, Spring Boot, Python.
- Databases & Cloud: MongoDB, MySQL, Firebase/Firestore, SQLite, PostgreSQL, Supabase, Cloudflare/Vercel, CI/CD.
- AI & Tools: Google Gemini API, GenAI Workflows, Claude Code, Model Context Protocol (MCP), Groq, Server-Sent Events (SSE), GitHub API, Redmine API, Google Calendar/Sheets APIs, DSA, Git & Agile.

CERTIFICATIONS:
- Anthropic (AI Training, Jun 2026): Claude Code in Action, Introduction to Model Context Protocol, Claude Code 101, Introduction to Agent Skills.
- OpenAI x GeeksforGeeks: Build with Codex.
- Others: AWS Cloud Architecting, Google Cloud Skills Boost, React Developer (Infosys Springboard), Python/JS/Bootstrap 4 (Infosys Springboard).
`.trim();

interface IncomingChatTurn {
  sender: "user" | "megh";
  text: string;
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/chat", async (req, res) => {
    try {
      const rawMessage = typeof req.body?.message === "string" ? req.body.message.trim() : "";
      if (!rawMessage) {
        return res.status(400).json({ error: "Please enter a message." });
      }
      if (rawMessage.length > MAX_CHAT_MESSAGE_LENGTH) {
        return res.status(400).json({
          error: `Message must be under ${MAX_CHAT_MESSAGE_LENGTH} characters.`,
        });
      }

      const apiKey = process.env.GEMINI_API_KEY?.trim();
      if (!apiKey) {
        return res.status(200).json({ configured: false, reply: null });
      }

      const rawHistory: IncomingChatTurn[] = Array.isArray(req.body?.history)
        ? req.body.history.slice(-MAX_CHAT_HISTORY_ITEMS)
        : [];

      const contents = [
        ...rawHistory
          .filter(
            (turn) =>
              turn &&
              typeof turn.text === "string" &&
              (turn.sender === "user" || turn.sender === "megh"),
          )
          .map((turn) => ({
            role: turn.sender === "user" ? "user" : "model",
            parts: [{ text: turn.text.slice(0, MAX_CHAT_MESSAGE_LENGTH) }],
          })),
        {
          role: "user",
          parts: [{ text: rawMessage }],
        },
      ];

      let replyText: string | undefined;
      let lastStatus = 0;

      for (const model of GEMINI_MODELS) {
        const geminiResponse = await fetch(
          `${GEMINI_API_BASE}/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              system_instruction: {
                parts: [{ text: PORTFOLIO_SYSTEM_PROMPT }],
              },
              contents,
              generationConfig: {
                temperature: 0.45,
                maxOutputTokens: 320,
              },
            }),
          },
        );

        lastStatus = geminiResponse.status;
        if (!geminiResponse.ok) {
          console.error(`[chat] Gemini model ${model} returned status ${geminiResponse.status}`);
          continue;
        }

        const data = await geminiResponse.json();
        const candidateText: string | undefined =
          data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (candidateText) {
          replyText = candidateText;
          break;
        }
      }

      if (!replyText) {
        return res.status(200).json({
          configured: true,
          reply: null,
          error: `Gemini unavailable (status ${lastStatus}); using local assistant.`,
        });
      }

      return res.status(200).json({ configured: true, reply: replyText });
    } catch {
      return res.status(200).json({ configured: false, reply: null });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;

      if (!name || !email || !subject || !message) {
        return res
          .status(400)
          .json({ message: "Please provide name, email, subject and message" });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Please provide a valid email address" });
      }

      const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
      if (!accessKey) {
        return res.status(500).json({
          success: false,
          message: "Contact service is not configured.",
        });
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          subject,
          message,
          from_name: name,
          from_email: email,
          reply_to: email,
          to: "megharajdandgavhal2004@gmail.com",
          botcheck: "",
        }),
      });

      const contentType = response.headers.get("content-type") ?? "";
      if (!contentType.includes("application/json")) {
        console.error("[contact] Web3Forms returned non-JSON status:", response.status);
        return res.status(502).json({
          success: false,
          message: "Email service blocked server request. Please try emailing directly.",
        });
      }

      const data = await response.json();

      if (data.success) {
        console.log("[contact] Web3Forms accepted submission:", data?.message ?? "ok");
        return res.status(200).json({
          success: true,
          message: "Thank you for your message. I will get back to you soon!",
        });
      }

      console.error("[contact] Web3Forms error:", data?.message ?? response.status);
      return res.status(502).json({
        success: false,
        message: "Failed to deliver message. Please try emailing directly.",
      });
    } catch {
      return res.status(500).json({
        success: false,
        message: "Unable to send message right now. Please try emailing directly.",
      });
    }
  });

  // Serve resume file from public directory
  app.get("/assets/MegharajDandgavhal_Resume.pdf", (_req, res) => {
    const resumePath = path.join(
      process.cwd(),
      "public",
      "assets",
      "Megharaj_Dandgavhal_Resume.pdf",
    );
    res.sendFile(resumePath);
  });

  const httpServer = createServer(app);
  return httpServer;
}
