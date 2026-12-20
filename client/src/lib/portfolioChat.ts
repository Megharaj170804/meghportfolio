/**
 * Smart local Q&A knowledge engine directly backed by `portfolioData.ts`.
 * Used automatically whenever live Gemini (`POST /api/chat`) isn't configured or available.
 * Every update to `portfolioData.ts` is automatically reflected here.
 */

import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  ENGINEERING_PRINCIPLES,
  EXPERIENCES,
  HERO_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '@/data/portfolioData';

interface KnowledgeDoc {
  keywords: string[];
  answer: string;
}

const STOP_WORDS = new Set([
  'the',
  'a',
  'an',
  'is',
  'are',
  'was',
  'were',
  'be',
  'to',
  'of',
  'and',
  'in',
  'on',
  'for',
  'with',
  'me',
  'my',
  'his',
  'he',
  'him',
  'tell',
  'what',
  'whats',
  'how',
  'many',
  'much',
  'did',
  'does',
  'do',
  'can',
  'you',
  'about',
  'please',
  'give',
  'show',
  'have',
  'has',
  'had',
  'got',
  'megharaj',
  'meghraj',
  'dandgavhal',
  'from',
  'at',
]);

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9+.#\s]/g, ' ')
    .split(/\s+/)
    .filter((word) => word.length > 1 && !STOP_WORDS.has(word));
}

function buildKnowledgeBase(): KnowledgeDoc[] {
  const docs: KnowledgeDoc[] = [];

  // Education entries (HSC, B.Tech, CGPA, percentages, marks, schools)
  for (const edu of EDUCATION) {
    const isHsc = edu.degree.toLowerCase().includes('hsc') || edu.degree.toLowerCase().includes('secondary');
    docs.push({
      keywords: [
        edu.degree,
        edu.institution,
        edu.location,
        edu.period,
        edu.score,
        'education',
        'marks',
        'score',
        'percentage',
        'percentages',
        'percent',
        'grade',
        'result',
        ...(isHsc
          ? ['hsc', '12th', 'twelfth', 'high school', 'junior college', 'board', 'school', 'jalgaon', 'gram vikas']
          : ['btech', 'b.tech', 'degree', 'college', 'cgpa', 'gpa', 'wit', 'walchand', 'solapur', 'graduation', 'university', 'it']),
      ],
      answer: `${edu.degree} — ${edu.institution}, ${edu.location} (${edu.period}). Score: ${edu.score}.`,
    });
  }

  // Experience entries
  for (const exp of EXPERIENCES) {
    docs.push({
      keywords: [
        exp.role,
        exp.company,
        exp.location,
        exp.period,
        exp.employmentType,
        exp.summary,
        ...exp.highlights,
        ...exp.stack,
        'experience',
        'exprience',
        'job',
        'work',
        'career',
        'company',
        'role',
        'worked',
        'working',
        'current',
        'history',
      ],
      answer: `${exp.role} at ${exp.company} (${exp.period}, ${exp.location}): ${exp.summary} Stack: ${exp.stack.join(', ')}.`,
    });
  }

  // Projects (Story & Side Missions)
  for (const project of PROJECTS) {
    docs.push({
      keywords: [
        project.title,
        project.tagline,
        project.category,
        project.period,
        project.description,
        project.roleSummary,
        ...project.stack,
        ...project.architectureHighlights,
        'project',
        'mission',
        'built',
        'app',
        'website',
        'portal',
      ],
      answer: `${project.title} (${project.period}${project.missionType === 'story' ? ' · Story Mission' : ''}): ${project.rewardText ?? project.description} Stack: ${project.stack.join(', ')}.${project.demoUrl ? ` Live: ${project.demoUrl}` : ''}`,
    });
  }

  // Achievements & Hackathons
  for (const ach of ACHIEVEMENTS) {
    docs.push({
      keywords: [
        ach.title,
        ach.event,
        ach.period,
        ach.outcome,
        ach.description,
        ach.projectName ?? '',
        ach.contribution ?? '',
        'hackathon',
        'award',
        'trophy',
        'prize',
        'win',
        'won',
        'winner',
        'runner',
        'competition',
        'achievement',
      ],
      answer: `${ach.outcome} — ${ach.title} (${ach.period}). ${ach.description}${ach.contribution ? ` ${ach.contribution}` : ''}`,
    });
  }

  // Certifications
  for (const cert of CERTIFICATIONS) {
    docs.push({
      keywords: [
        cert.title,
        cert.provider,
        cert.focus,
        cert.description,
        cert.date ?? '',
        cert.group ?? '',
        'cert',
        'certification',
        'certificate',
        'course',
        'badge',
        'training',
      ],
      answer: `${cert.title} by ${cert.provider}${cert.date ? ` (${cert.date})` : ''} — ${cert.focus}: ${cert.description}`,
    });
  }

  // Skill categories
  for (const cat of SKILL_CATEGORIES) {
    docs.push({
      keywords: [
        cat.title,
        cat.subtitle,
        ...cat.skills.map((s) => s.name),
        'skill',
        'skills',
        'stack',
        'tech',
        'technology',
        'tools',
        'languages',
      ],
      answer: `${cat.title}: ${cat.skills.map((s) => s.name).join(', ')}.`,
    });
  }

  // Principles & metrics
  for (const p of ENGINEERING_PRINCIPLES) {
    docs.push({
      keywords: [p.title, p.description, 'principle', 'approach', 'style', 'strength', 'why hire'],
      answer: `${p.title}: ${p.description}`,
    });
  }

  docs.push({
    keywords: ['metrics', 'stats', 'numbers', 'summary', 'highlights', 'overview', ...HERO_METRICS.map((m) => m.label)],
    answer: HERO_METRICS.map((m) => `${m.value} ${m.label} (${m.detail})`).join(' · '),
  });

  return docs;
}

const KNOWLEDGE_BASE = buildKnowledgeBase();

export function getLocalPortfolioReply(question: string): string {
  const q = question.toLowerCase().trim();

  if (/^(hi|hello|hey|yo|sup|greetings|namaste)\b/.test(q)) {
    return `Hey! I can answer anything about ${PROFILE.name} — his marks (B.Tech & HSC), experience at Tekdi Technologies, every project (Tuli, ONDC, DevPilot, SkillGap AI, Vaani, etc.), hackathons (ThreadAI), certifications, skills, or contact info.`;
  }

  // Direct high-confidence intents
  if (/\b(hsc|12th|twelfth|high school|junior college|gram vikas)\b/.test(q)) {
    const hsc = EDUCATION[1];
    return `${PROFILE.shortName} scored ${hsc.score} in ${hsc.degree} from ${hsc.institution}, ${hsc.location} (${hsc.period}).`;
  }
  if (/\b(cgpa|btech|b\.tech|wit|walchand|solapur|college degree|graduation)\b/.test(q)) {
    const btech = EDUCATION[0];
    return `${PROFILE.shortName} has an ${btech.score} in ${btech.degree} from ${btech.institution} (${btech.period}).`;
  }
  if (/\b(percentage|percentages|percent|marks|score|scores|grades|result)\b/.test(q)) {
    return `${PROFILE.shortName}’s academic scores: ${EDUCATION.map((e) => `${e.degree} — ${e.score} (${e.institution})`).join(' | ')}.`;
  }
  if (/\b(all|list)\b/.test(q) && /\b(project|projects|mission|missions|work)\b/.test(q)) {
    const story = PROJECTS.filter((p) => p.missionType === 'story').map((p) => p.title);
    const side = PROJECTS.filter((p) => p.missionType !== 'story').map((p) => p.title);
    return `Story Missions: ${story.join(', ')}. Side Missions: ${side.join(', ')}. Ask about any one for details!`;
  }
  if (/\b(experience|exprience|career|work history|job history)\b/.test(q)) {
    return EXPERIENCES.map((e) => `${e.role} at ${e.company} (${e.period})`).join(' · ') + '. Ask about any role for full details!';
  }
  if (/\b(contact|email|phone|number|call|reach|hire|available|open to work)\b/.test(q)) {
    return `Reach ${PROFILE.shortName} at ${PROFILE.email} or ${PROFILE.phone}. He is based in ${PROFILE.location} and typically replies within 24 hours.`;
  }
  if (/\b(location|where|live|city|hometown|pune|jalgaon)\b/.test(q)) {
    return `${PROFILE.shortName} is based in ${PROFILE.location} (hometown: ${PROFILE.hometown}).`;
  }
  if (/\b(resume|cv|pdf)\b/.test(q)) {
    return `You can preview or download ${PROFILE.shortName}’s latest resume PDF from the Resume button in the top navbar, About section, or Pause Menu (ESC).`;
  }
  if (/\b(github|linkedin|hackerrank|instagram|social)\b/.test(q)) {
    return `GitHub: ${PROFILE.socials.github} | LinkedIn: ${PROFILE.socials.linkedin} | HackerRank: ${PROFILE.socials.hackerrank}. Quick links are also in the Apps tab!`;
  }
  if (/\b(who is|about him|about megharaj|tell me about him|bio|intro)\b/.test(q)) {
    return `${PROFILE.name} — ${PROFILE.role} at ${PROFILE.company}, ${PROFILE.location}. ${PROFILE.subheadline}`;
  }
  if (/\b(all|list)\b/.test(q) && /\b(cert|certification|certifications|certificate|badges)\b/.test(q)) {
    return `Certifications (${CERTIFICATIONS.length}): ${CERTIFICATIONS.map((c) => `${c.title} (${c.provider})`).join(', ')}.`;
  }
  if (/\b(all|list)\b/.test(q) && /\b(skill|skills|stack|tech)\b/.test(q)) {
    return SKILL_CATEGORIES.map((c) => `${c.title}: ${c.skills.slice(0, 5).map((s) => s.name).join(', ')}`).join(' | ');
  }

  // Fuzzy keyword scoring across the entire portfolio knowledge base
  const tokens = tokenize(q);
  if (tokens.length > 0) {
    let bestScore = 0;
    let bestDoc: KnowledgeDoc | null = null;

    for (const doc of KNOWLEDGE_BASE) {
      const haystack = doc.keywords.join(' ').toLowerCase();
      let score = 0;
      for (const token of tokens) {
        if (haystack.includes(token)) {
          score += token.length >= 4 ? 2 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestDoc = doc;
      }
    }

    if (bestDoc && bestScore >= 2) {
      return bestDoc.answer;
    }
  }

  return `I answer questions about ${PROFILE.shortName}’s profile — try asking about his HSC/B.Tech marks, experience at Tekdi, projects (Tuli, ONDC, DevPilot, ThreadAI), skills, certifications, or contact info!`;
}
