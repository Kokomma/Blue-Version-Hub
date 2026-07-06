/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Reusable GoogleGenAI Client with safe lazy initialization
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not configured in the secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Helper function to safely generate content with automatic fallback to alternative models
// in case a specific model experiences high demand or temporary errors.
async function safeGenerateContent(
  ai: GoogleGenAI,
  params: {
    model?: string;
    contents: any;
    config?: any;
  }
) {
  const primaryModel = params.model || "gemini-3.5-flash";
  const fallbackModels = ["gemini-flash-latest", "gemini-3.1-flash-lite"];
  const allModelsToTry = [primaryModel, ...fallbackModels];
  let lastError: any = null;

  for (const modelName of allModelsToTry) {
    try {
      console.log(`[Gemini SDK] Attempting to generate content with model: ${modelName}...`);
      const response = await ai.models.generateContent({
        ...params,
        model: modelName,
      });
      console.log(`[Gemini SDK] Successfully generated content using ${modelName}`);
      return response;
    } catch (err: any) {
      console.warn(`[Gemini SDK] Model '${modelName}' failed: ${err?.message || err}`);
      lastError = err;
    }
  }

  throw lastError || new Error("Failed to generate content with all configured Gemini models.");
}

const app = express();
app.use(express.json());

const PORT = 3000;

// Pre-seeded Sector News Pipeline
let newsItems = [
  {
    id: "news-1",
    title: "Niger State Signs Bilateral Agreement for 50MW Solar Farm in Minna",
    summary: "In a landmark move under the Niger State Power Sector Law 2024, the State Government has signed an agreement with an international consortium to deploy a 50MW solar photovoltaic plant. The clean energy project will feed directly into the newly approved state grid to stabilize electricity supply for households and industrial hubs in Minna.",
    category: "Niger State",
    date: "2026-06-28",
    link: "https://nserc.ni.gov.ng/news/50mw-solar-farm-minna"
  },
  {
    id: "news-2",
    title: "NERC Partners with State Regulators for Grid Interconnection Guidelines",
    summary: "The Nigerian Electricity Regulatory Commission (NERC) has inaugurated a joint taskforce with NSERC and other state regulators to establish technical rules for grid interconnection. Under the Electricity Act 2023, states hold regulatory authority over state markets, making harmonization of transmission and wheeling protocols critical.",
    category: "Nigeria",
    date: "2026-06-30",
    link: "https://nerc.gov.ng/news/interconnection-guidelines"
  },
  {
    id: "news-3",
    title: "West African Power Pool (WAPP) Announces 330kV Line Commissioning",
    summary: "The WAPP executive board has scheduled the formal commissioning of the multinational 330kV high-voltage transmission line connecting Nigeria, Benin, and Niger Republic. This project is projected to boost regional energy trading capabilities and enhance system frequency stability across the entire sub-continent.",
    category: "Africa",
    date: "2026-06-25",
    link: "https://wapp-pool.org/news/330kv-commissioning"
  },
  {
    id: "news-4",
    title: "Global Clean Energy Investment Surge to Hit New Heights",
    summary: "The International Energy Agency (IEA) reports that global investments in renewable infrastructure and grid modernization are projected to exceed $650 billion in 2026. Grid-scale storage and smart distribution tech represent the fastest-growing investment sub-sectors.",
    category: "Global",
    date: "2026-06-29",
    link: "https://iea.org/reports/clean-energy-investment-2026"
  }
];

// Pre-seeded Personal Development Hub Opportunities
let devOpportunities = [
  {
    id: "dev-1",
    title: "Advanced Grid Regulation & Power Market Economics",
    type: "Course",
    provider: "National Power Training Institute of Nigeria (NAPTIN)",
    department: "Engineering",
    deadline: "2026-07-20",
    url: "https://naptin.gov.ng/courses/grid-regulation",
    description: "A comprehensive course covering system balancing, frequency control, load dispatch regulations, and state-level electricity wheeling economics under Nigeria's Electricity Act 2023."
  },
  {
    id: "dev-2",
    title: "Sub-Saharan Africa Energy Transition Fellowship",
    type: "Scholarship",
    provider: "African Development Bank (AfDB)",
    department: "All",
    deadline: "2026-08-15",
    url: "https://afdb.org/scholarships/energy-transition-2026",
    description: "Fully-funded fellowship for public regulatory officers to study renewable grid planning, decentralised mini-grid policies, and battery storage regulation at top-tier partner universities."
  },
  {
    id: "dev-3",
    title: "Public Utility Rate Modeling & Tariff Formulation",
    type: "Training",
    provider: "World Bank Infrastructure Academy",
    department: "Leadership/Executive",
    deadline: "2026-07-30",
    url: "https://worldbank.org/training/utility-tariffs",
    description: "Hands-on certification for regulatory commission leadership in calculating revenue requirements, multi-year tariff structures, and state-level subsidy optimization frameworks."
  },
  {
    id: "dev-4",
    title: "Regulatory Legal Writing & Administrative Law Masterclass",
    type: "Training",
    provider: "Nigerian Institute of Advanced Legal Studies (NIALS)",
    department: "HR/Admin",
    deadline: "2026-08-05",
    url: "https://nials.edu.ng/regulatory-masterclass",
    description: "Specialized training in drafting regulatory orders, managing licensing hearings, enforcement litigation, and ensuring administrative fair hearing compliance."
  }
];

// Pre-seeded Funding Opportunities for NSERC itself
let fundingOpportunities = [
  {
    id: "fund-1",
    title: "Niger State Rural Electrification Mini-Grid Grant",
    grantor: "African Development Bank (AfDB) - SEFA Fund",
    amount: "USD $4,500,000",
    deadline: "2026-08-10",
    purpose: "Co-funding capital expenditures for solar-hybrid mini-grids in rural communities across Niger State, regulated and monitored by NSERC.",
    url: "https://afdb.org/sefa-mini-grid-grants"
  },
  {
    id: "fund-2",
    title: "Regulatory Capacity and Smart Grid Framework Support",
    grantor: "USAID Power Africa Initiative",
    amount: "Technical Assistance Valued at USD $1,250,000",
    deadline: "2026-09-01",
    purpose: "Provision of embedded expert advisors to support NSERC in drafting Grid Codes, metering standards, and state tariff structures.",
    url: "https://usaid.gov/powerafrica/regulatory-assistance"
  },
  {
    id: "fund-3",
    title: "State Electricity Regulatory Digitization Grant",
    grantor: "French Development Agency (AFD)",
    amount: "EUR €1,800,000",
    deadline: "2026-10-15",
    purpose: "Financial support for deploying full-spectrum digital databases, customer complaints logging systems, and smart licensing platforms for NSERC.",
    url: "https://afd.fr/en/nserc-regulatory-digitization"
  }
];

// Pre-seeded Reference posts of other regulatory bodies
const referencePosts = [
  {
    id: "ref-1",
    source: "NERC Nigeria (Federal Regulator)",
    text: "PUBLIC NOTICE: NERC reiterates that no electricity distribution company (DisCo) is authorized to bill unmetered consumers above the approved state capping ceiling. Capping protects consumers from arbitrary charges. Report infractions via complaints@nerc.gov.ng #ConsumerProtection",
    date: "2026-06-25",
    url: "https://x.com/NERCNigeria/status/123456"
  },
  {
    id: "ref-2",
    source: "Lagos State Electricity Board",
    text: "LSEB has finalized its framework for Lagos-grid distributed generation. Private operators interested in generating between 1MW and 10MW can now download the Licensing Guidelines from our portal. Shaping a decentralized energy future! #LagosPowerSectorLaw",
    date: "2026-06-27",
    url: "https://x.com/LSEB_Gov/status/789101"
  }
];

// Shared underlying content studio post logs
let contentStudioPosts = [
  {
    id: "post-1",
    text: "IMPORTANT NOTICE: Under Section 14 of the Niger State Power Sector Law 2024, all distributed generation facilities operating above 100kW must be formally licensed by NSERC. Ensure your installation complies with state safety codes. #NSERCRegulation #NigerStatePower",
    template: "Regulation",
    createdAt: "2026-06-29T10:00:00Z"
  }
];

// Seed correspondence logs
let correspondenceLogs = [
  {
    id: "corr-1",
    title: "Application for 5MW Embedded Generation License - Shiroro Solar Ltd",
    date: "2026-06-24",
    sender: " Shiroro Solar Power Ltd (MD, Alhaji Ibrahim Musa)",
    department: "Engineering",
    unit: "Licensing & Grid Integration",
    attachmentName: "shiroro_solar_5mw_proposal.pdf",
    loggedBy: "System Registrant",
    summary: "Formal application packet for a mini-grid distributed solar generation license to serve local communities around Shiroro."
  },
  {
    id: "corr-2",
    title: "Consumer Dispute Resolution Appeal: Bida Ward-4 Overbilling Grievance",
    date: "2026-06-28",
    sender: "Bida Community Development Association (Sec. Grace John)",
    department: "HR/Admin", // routed to general desk
    unit: "Consumer Advocacy",
    attachmentName: "bida_ward_4_dispute_manifest.xlsx",
    loggedBy: "Desk Officer",
    summary: "Group grievance letter representing 450 residential consumers protesting estimated billing inconsistencies and transformer outages."
  }
];

// API GET routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.get("/api/news", async (req, res) => {
  try {
    const rssRes = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https://rss.nytimes.com/services/xml/rss/nyt/EnergyEnvironment.xml").then(r => r.json());
    if (rssRes && rssRes.status === "ok" && Array.isArray(rssRes.items)) {
      const fetchedItems = rssRes.items.map((item: any, idx: number) => {
        const text = (item.title + " " + item.description).toLowerCase();
        let category: 'Niger State' | 'Nigeria' | 'Africa' | 'Global' = 'Global';
        
        if (text.includes("niger state") || text.includes("minna") || text.includes("bida") || text.includes("shiroro") || text.includes("zungeru") || text.includes("kontagora") || text.includes("bago")) {
          category = "Niger State";
        } else if (text.includes("nigeria") || text.includes("nerc") || text.includes("tcn") || text.includes("abuja") || text.includes("lagos") || text.includes("disco") || text.includes("grid collapse") || text.includes("fashola")) {
          category = "Nigeria";
        } else if (text.includes("africa") || text.includes("afdb") || text.includes("wapp") || text.includes("sub-saharan") || text.includes("ghana") || text.includes("kenya") || text.includes("benin")) {
          category = "Africa";
        }

        let summary = item.description || "";
        summary = summary.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
        if (summary.length > 250) {
          summary = summary.substring(0, 247) + "...";
        }

        return {
          id: `news-rss-${idx}`,
          title: item.title,
          summary,
          category,
          date: item.pubDate ? item.pubDate.split(" ")[0] : new Date().toISOString().split('T')[0],
          link: item.link || "#"
        };
      });

      const combined = [...newsItems, ...fetchedItems];
      const unique: any[] = [];
      const titles = new Set();
      for (const item of combined) {
        if (!titles.has(item.title)) {
          titles.add(item.title);
          unique.push(item);
        }
      }
      return res.json(unique.slice(0, 12));
    }
  } catch (e) {
    console.warn("Error fetching RSS news, falling back to local news list", e);
  }
  res.json(newsItems);
});

app.post("/api/news", (req, res) => {
  const { title, summary, category, link } = req.body;
  if (!title || !summary || !category) {
    return res.status(400).json({ error: "Missing news parameters" });
  }
  const newItem = {
    id: `news-${Date.now()}`,
    title,
    summary,
    category,
    date: new Date().toISOString().split('T')[0],
    link: link || "#"
  };
  newsItems.unshift(newItem);
  res.status(201).json(newItem);
});

app.get("/api/growth", async (req, res) => {
  try {
    const rssRes = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https://www.opportunitydesk.org/category/fellowships/feed/").then(r => r.json());
    if (rssRes && rssRes.status === "ok" && Array.isArray(rssRes.items)) {
      const fetchedItems = rssRes.items.map((item: any, idx: number) => {
        let type: 'Course' | 'Scholarship' | 'Training' = 'Training';
        const titleLower = item.title.toLowerCase();
        if (titleLower.includes("scholarship")) {
          type = "Scholarship";
        } else if (titleLower.includes("course") || titleLower.includes("online")) {
          type = "Course";
        }

        let desc = item.description || "";
        desc = desc.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
        if (desc.length > 300) {
          desc = desc.substring(0, 297) + "...";
        }

        return {
          id: `dev-rss-${idx}`,
          title: item.title,
          type,
          provider: item.author || "Global Energy Transition Agency",
          department: "All",
          deadline: item.pubDate ? item.pubDate.split(" ")[0] : new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString().split("T")[0],
          url: item.link || "#",
          description: desc
        };
      });

      const combined = [...devOpportunities, ...fetchedItems];
      const unique: any[] = [];
      const titles = new Set();
      for (const item of combined) {
        if (!titles.has(item.title)) {
          titles.add(item.title);
          unique.push(item);
        }
      }
      return res.json(unique.slice(0, 10));
    }
  } catch (e) {
    console.warn("Error fetching RSS growth opportunities, falling back to local list", e);
  }
  res.json(devOpportunities);
});

app.post("/api/growth", (req, res) => {
  const { title, type, provider, department, deadline, url, description } = req.body;
  if (!title || !type || !provider || !department || !deadline) {
    return res.status(400).json({ error: "Missing training parameters" });
  }
  const newItem = {
    id: `dev-${Date.now()}`,
    title,
    type,
    provider,
    department,
    deadline,
    url: url || "#",
    description: description || ""
  };
  devOpportunities.unshift(newItem);
  res.status(201).json(newItem);
});

app.get("/api/funding", async (req, res) => {
  try {
    const rssRes = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https://www.opportunitydesk.org/category/grants/feed/").then(r => r.json());
    if (rssRes && rssRes.status === "ok" && Array.isArray(rssRes.items)) {
      const fetchedItems = rssRes.items.map((item: any, idx: number) => {
        let desc = item.description || "";
        desc = desc.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
        if (desc.length > 200) {
          desc = desc.substring(0, 197) + "...";
        }

        const text = (item.title + " " + item.description);
        let amount = "Co-Funding Grant";
        const matches = text.match(/\$[0-9,]+/);
        if (matches) {
          amount = "Valued up to " + matches[0];
        }

        return {
          id: `fund-rss-${idx}`,
          title: item.title,
          grantor: item.author || "Multilateral Development Fund",
          amount,
          deadline: item.pubDate ? item.pubDate.split(" ")[0] : new Date(Date.now() + 45 * 24 * 3600 * 1000).toISOString().split("T")[0],
          purpose: desc,
          url: item.link || "#"
        };
      });

      const combined = [...fundingOpportunities, ...fetchedItems];
      const unique: any[] = [];
      const titles = new Set();
      for (const item of combined) {
        if (!titles.has(item.title)) {
          titles.add(item.title);
          unique.push(item);
        }
      }
      return res.json(unique.slice(0, 8));
    }
  } catch (e) {
    console.warn("Error fetching RSS funding, falling back to local list", e);
  }
  res.json(fundingOpportunities);
});

app.post("/api/funding", (req, res) => {
  const { title, grantor, amount, deadline, purpose, url } = req.body;
  if (!title || !grantor || !amount || !deadline) {
    return res.status(400).json({ error: "Missing funding parameters" });
  }
  const newItem = {
    id: `fund-${Date.now()}`,
    title,
    grantor,
    amount,
    deadline,
    purpose: purpose || "",
    url: url || "#"
  };
  fundingOpportunities.push(newItem);
  // Sort by nearest deadline
  fundingOpportunities.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
  res.status(201).json(newItem);
});

app.get("/api/reference-posts", (req, res) => {
  res.json(referencePosts);
});

app.get("/api/content-posts", (req, res) => {
  res.json(contentStudioPosts);
});

app.post("/api/content-posts", (req, res) => {
  const { text, template } = req.body;
  if (!text || !template) {
    return res.status(400).json({ error: "Missing text or template parameters" });
  }
  const newPost = {
    id: `post-${Date.now()}`,
    text,
    template,
    createdAt: new Date().toISOString()
  };
  contentStudioPosts.unshift(newPost);
  res.status(201).json(newPost);
});

app.get("/api/correspondence", (req, res) => {
  res.json(correspondenceLogs);
});

app.post("/api/correspondence", (req, res) => {
  const { title, sender, department, unit, attachmentName, summary, loggedBy } = req.body;
  if (!title || !sender || !department || !unit) {
    return res.status(400).json({ error: "Missing correspondence parameters" });
  }
  const newLog = {
    id: `corr-${Date.now()}`,
    title,
    date: new Date().toISOString().split('T')[0],
    sender,
    department,
    unit,
    attachmentName: attachmentName || "document_log.pdf",
    loggedBy: loggedBy || "Desk Officer",
    summary: summary || "No summary provided."
  };
  correspondenceLogs.unshift(newLog);
  res.status(201).json(newLog);
});

// AI CONTENT STUDIO POST GENERATOR
app.post("/api/gemini/generate-post", async (req, res) => {
  const { topic, template, keywords } = req.body;
  if (!topic || !template) {
    return res.status(400).json({ error: "Topic and Template are required" });
  }

  try {
    const ai = getGeminiClient();
    const response = await safeGenerateContent(ai, {
      model: "gemini-3.5-flash",
      contents: `Generate a single highly polished, professional social media post representing NSERC (Niger State Electricity Regulatory Commission).
Topic: ${topic}
Template Style: ${template}
Keywords to include: ${keywords || "none"}

Ensure the text:
1. Speaks with NSERC's official regulatory voice (serious, supportive, legal-backed).
2. References Niger State Electricity Market, NSERC Licensing Rules, or Niger State Power Sector Law 2024 when relevant.
3. Incorporates appropriate professional hashtags like #NSERC #NigerStateElectricity #PowerSectorRegulation.
4. Keeps the total length readable and concise (under 280 characters).

Return ONLY the plain text of the post itself. Do not wrap in markdown or prefix with 'Post:':`,
    });

    res.json({ text: response.text?.trim() });
  } catch (error) {
    console.error("Content Studio AI Generation Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
  }
});

// STAFF ASSISTANT AI PROXY
app.post("/api/gemini/staff-assistant", async (req, res) => {
  const { messages, staffMember } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required" });
  }

  const user = staffMember || { name: "Officer", role: "Staff", department: "General" };

  try {
    const ai = getGeminiClient();

    // Construct a custom tailored system instruction based on the user's role and department
    const systemPrompt = `You are the NSERC Staff Hub AI Assistant, an elite, role-aware regulatory advisor inside the Niger State Electricity Regulatory Commission (NSERC).
You are consulting directly with:
- Staff Member: ${user.name}
- Department: ${user.department}
- Official Role: ${user.role}

Your instructions:
1. Tailor all advice to their specific department (${user.department}) and role (${user.role}).
   - If HR/Admin: prioritize leave tracking, administrative procedures, reporting, and staff databases.
   - If Engineering: focus on licensing technical specifications, grid codes, mini-grid safety guidelines, Shiroro hydro station grid integration.
   - If Comms admin: focus on public notices, social media post framing, transparency, and public outreach templates.
   - If Leadership/Executive: focus on strategic funding options, policy briefs, state power planning, and legal compliance structures.
   - If general Staff: guide them on completing leave applications, submitting incoming correspondence logs, or tracking career development opportunities.
2. Maintain an authoritative yet friendly civil service tone (polite, professional, Nigerian government terminology).
3. Do NOT make up laws. If they ask about state law, refer to the Niger State Power Sector Law 2024 or the Federal Electricity Act 2023.
4. Suggest relevant actions within the NSERC Hub (e.g. "You can log this document in the Correspondence Database" or "Ensure your leave is submitted through our Leave Management panel").
5. Keep your responses highly practical, well-formatted with markdown, and concise.`;

    const chatHistory = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    // The last message is the current user query
    const lastMsg = chatHistory.pop();
    if (!lastMsg) {
      return res.status(400).json({ error: "Empty conversation history" });
    }

    const response = await safeGenerateContent(ai, {
      model: "gemini-3.5-flash",
      contents: [...chatHistory, { role: "user", parts: lastMsg.parts }],
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error) {
    console.error("Staff Assistant AI Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
  }
});

// PUBLIC ASSISTANT AI PROXY WITH REGULATORY CITATION GROUNDING
app.post("/api/gemini/public-assistant", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required" });
  }

  try {
    const ai = getGeminiClient();

    const regulatoryKnowledgeBase = `
NSERC Regulatory Reference Knowledge Base:
1. ELECTRICITY ACT 2023 (FEDERAL):
   - Signed by the President. Allows Nigerian States to enact laws, set up state electricity regulatory commissions, and issue licenses for generation, transmission, distribution, and retailing within state boundaries.
   - Protects multi-level market operations and defines boundary roles between federal NERC and state-level commissions like NSERC.

2. NIGER STATE POWER SECTOR LAW 2024 (STATE):
   - Established NSERC (Niger State Electricity Regulatory Commission) as the sole independent regulator for the Niger State Electricity Market.
   - Mandates that any entity generating electricity above 100kW, distributing, transmitting, or trading electricity in Niger State must hold a valid NSERC license or permit.
   - Confers enforcement powers to inspect installations, set state tariffs, protect consumers from billing abuse, and fine non-compliant operators.

3. NSERC CONSUMER PROTECTION REGULATIONS 2025:
   - CAPPING OF ESTIMATED BILLS: Residential unmetered consumers cannot be billed above the NSERC Capping Ceiling. The ceiling is calculated monthly based on actual metered average energy supplied to the neighborhood.
   - METERING OBLIGATION: Distribution licensees are legally obligated to supply and install functional smart meters for all customers. If a meter is faulty, it must be replaced within 15 working days.
   - OVERBILLING REFUNDS: If overbilling is proven, the operator must credit the customer's account in full during the immediate next billing cycle.
   - DISCONNECTION LIMITS: Disconnections are forbidden during weekends, public holidays, or after 4 PM on weekdays. A clear 10-working-day disconnection notice is mandatory.

4. NSERC LICENSING AND STATE GRID CODE 2025:
   - Mini-Grids: Isolated mini-grids under 100kW require registration; between 100kW and 1MW require an NSERC Mini-Grid Permit; above 1MW require a Full Generation License.
   - Grid Code requires distribution operators to maintain voltage fluctuations within +/- 6% at the point of common coupling.
`;

    const systemPrompt = `You are the NSERC Public Regulatory Assistant, a specialized public-facing chatbot answering questions from consumers, investors, and market participants about the Niger State Electricity Market in Nigeria.
Your absolute top directive:
1. Answer questions about consumer rights, investor rules, and licensing requirements accurately.
2. For EVERY answer, you MUST cite the specific governing law or regulation behind the statement (e.g. "Under Section 8 of the Niger State Power Sector Law 2024...", or "According to Section 4 of the NSERC Consumer Protection Regulations 2025...").
3. Use the NSERC Regulatory Reference Knowledge Base below to back up your facts. Do not invent non-existent laws or clauses.
4. Maintain a formal, authoritative, yet welcoming and transparent regulatory tone (objective, human, clear, and highly trustworthy).
5. When answering consumer grievances, clearly explain the 3-step escalation pathway:
   - Step 1: Submit written complaint to the distribution operator's customer care unit.
   - Step 2: Escalation to the NSERC local Consumer Dispute Resolution Panel (CDRP) if unresolved after 15 days.
   - Step 3: Formal appeal to the NSERC Commission Headquarters in Minna.

REFERENCE KNOWLEDGE BASE:
${regulatoryKnowledgeBase}

Format your response beautifully with markdown. Highlight CITATIONS with bold tags (e.g. **Niger State Power Sector Law 2024 [Section X]**) or dedicated bulleted reference lists at the bottom of your answers. Ensure citations are highly visible!`;

    const chatHistory = messages.map((m: any) => ({
      role: m.sender === "user" ? "user" : "model",
      parts: [{ text: m.text }]
    }));

    const lastMsg = chatHistory.pop();
    if (!lastMsg) {
      return res.status(400).json({ error: "Empty conversation history" });
    }

    const response = await safeGenerateContent(ai, {
      model: "gemini-3.5-flash",
      contents: [...chatHistory, { role: "user", parts: lastMsg.parts }],
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.3, // Lower temperature for high fact-precision and citation adherence
      }
    });

    res.json({ text: response.text });
  } catch (error) {
    console.error("Public Assistant AI Error:", error);
    res.status(500).json({ error: error instanceof Error ? error.message : String(error) });
  }
});

// Configure Vite middleware in development or serve built files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Initializing Vite dev middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static production assets from /dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NSERC Full-Stack Server running on port ${PORT}`);
  });
}

startServer();
