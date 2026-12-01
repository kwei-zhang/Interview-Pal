import type { BehavioralQuestion } from "../types";

// One practice entry per Amazon Leadership Principle most often asked in BQ rounds.
// Sample questions go only to the AI interviewer: one opens the session, the rest are alternate angles.
export const behavioralQuestions: BehavioralQuestion[] = [
  {id: "customer-obsession", competency: "Customer Obsession", question: "Customer Obsession", description: "Start from what the customer needs and work backward, even when no one asked for it.", sampleQuestions: [
    "Tell me about a time you went beyond the stated requirements to improve the experience for your users.",
    "Describe a time you had to meet a customer's needs under a tight deadline.",
    "Tell me about a time you used customer feedback to change what you were building.",
    "Describe a time you had to balance what a customer asked for with what was technically right.",
  ]},
  {id: "ownership", competency: "Ownership", question: "Ownership", description: "Act on behalf of the whole product, beyond your assigned tasks, and think long term.", sampleQuestions: [
    "Tell me about a time you took on a problem that was outside your assigned responsibilities.",
    "Tell me about a production issue you owned from investigation to fix.",
    "Describe a time you chose long-term quality over a short-term win.",
    "Tell me about a time you noticed a risk that no one else was addressing.",
  ]},
  {id: "invent-and-simplify", competency: "Invent and Simplify", question: "Invent and Simplify", description: "Look for new and simpler ways of doing things, and bring the team along.", sampleQuestions: [
    "Tell me about a time you found a simpler way to solve a complex problem.",
    "Describe a time you introduced a new tool or approach that your team was not used to.",
    "Tell me about a process or piece of code you simplified, and what it changed.",
    "Describe a time you had to convince your team to try a new idea.",
  ]},
  {id: "learn-and-be-curious", competency: "Learn and Be Curious", question: "Learn and Be Curious", description: "Keep learning, explore new possibilities, and bring what you learn back to the work.", sampleQuestions: [
    "Tell me about a time you learned a new technology on your own because you were curious.",
    "Describe a time you explored something beyond your daily work and brought it back to your project.",
    "Tell me about the most recent thing you learned that changed how you work.",
    "Describe a time you questioned how something worked and dug in to understand it.",
  ]},
  {id: "earn-trust", competency: "Earn Trust", question: "Earn Trust", description: "Be candid, admit mistakes, and keep commitments so others can rely on you.", sampleQuestions: [
    "Tell me about a time you made a commitment you later realized you could not keep.",
    "Describe a time you worked with another team or stakeholder to reach a shared outcome.",
    "Tell me about a time you had to deliver bad news to a client or manager.",
    "Describe a time you received critical feedback and what you did with it.",
  ]},
  {id: "dive-deep", competency: "Dive Deep", question: "Dive Deep", description: "Stay close to the details, question the numbers, and find the real root cause.", sampleQuestions: [
    "Tell me about a time you had to dig deep into a system or data to find the root cause of a problem.",
    "Describe a time you solved a difficult performance or scalability problem.",
    "Tell me about a time the data told a different story than people expected.",
    "Describe the most complex technical problem you have debugged.",
  ]},
  {id: "have-backbone", competency: "Have Backbone", question: "Have Backbone", description: "Respectfully challenge decisions you disagree with, then commit once a decision is made.", sampleQuestions: [
    "Tell me about a time you disagreed with your manager or tech lead.",
    "Describe a time you raised a risk that others wanted to postpone.",
    "Tell me about a time you committed to a decision you disagreed with.",
    "Describe a time you pushed back on a request from a stakeholder.",
  ]},
  {id: "deliver-results", competency: "Deliver Results", question: "Deliver Results", description: "Focus on the outcomes that matter and deliver them with quality, despite setbacks.", sampleQuestions: [
    "Tell me about a time you delivered an important result despite a significant obstacle.",
    "Describe a time you kept improving a feature after it already worked.",
    "Tell me about a time you had to deliver under a tight deadline with limited resources.",
    "Describe a time you missed a goal and what you did about it.",
  ]},
];

// Retired questions stay resolvable so earlier interview sessions and story links still load and validate.
export interface ArchivedBehavioralQuestion {id: string; question: string; competency: string; followUp: string; archived: true}
export const archivedBehavioralQuestions: ArchivedBehavioralQuestion[] = [
  // Original question bank.
  {id: "team-collaboration", competency: "Teamwork", question: "Tell me about a project where collaboration made the difference.", followUp: "What did you personally do to help the team work together?"},
  {id: "team-support", competency: "Teamwork", question: "Describe a time you helped a teammate who was struggling.", followUp: "How did you balance supporting them with your own responsibilities?"},
  {id: "team-cross-functional", competency: "Teamwork", question: "Tell me about working with people outside your engineering team.", followUp: "How did you establish shared expectations?"},
  {id: "ownership-initiative", competency: "Ownership", question: "Describe a problem you took ownership of without being asked.", followUp: "How did you decide it was worth your time?"},
  {id: "ownership-incident", competency: "Ownership", question: "Tell me about a production issue you helped resolve.", followUp: "What changed afterward to reduce the chance of it happening again?"},
  {id: "ownership-tradeoff", competency: "Ownership", question: "Describe a time you chose between speed and long-term quality.", followUp: "What evidence guided the decision?"},
  {id: "conflict-disagreement", competency: "Conflict", question: "Tell me about a technical disagreement with a teammate.", followUp: "What did you learn from their perspective?"},
  {id: "conflict-feedback", competency: "Conflict", question: "Describe a time you received feedback that was difficult to hear.", followUp: "What did you change as a result?"},
  {id: "conflict-resolution", competency: "Conflict", question: "Tell me about a time competing priorities created tension.", followUp: "How did you reach a workable agreement?"},
  {id: "leadership-influence", competency: "Leadership", question: "Describe a time you influenced a decision without formal authority.", followUp: "How did you build support for your proposal?"},
  {id: "leadership-mentoring", competency: "Leadership", question: "Tell me about someone you mentored or helped develop.", followUp: "How did you know your support was effective?"},
  {id: "leadership-direction", competency: "Leadership", question: "Describe a time you helped a team find direction.", followUp: "What did you do when people wanted different outcomes?"},
  {id: "learning-failure", competency: "Learning", question: "Tell me about a mistake or failure that changed how you work.", followUp: "What concrete habit or process did you change?"},
  {id: "learning-new-skill", competency: "Learning", question: "Describe a time you learned an unfamiliar technology to deliver something.", followUp: "How did you choose what to learn first?"},
  {id: "learning-adjustment", competency: "Learning", question: "Tell me about a plan that did not work and how you adapted.", followUp: "What was the earliest signal that you needed to change course?"},
  {id: "communication-complexity", competency: "Communication", question: "Describe explaining a complex technical idea to a nontechnical audience.", followUp: "How did you check that they understood?"},
  {id: "communication-expectations", competency: "Communication", question: "Tell me about communicating a delay or difficult update.", followUp: "What did you offer people so they could make a decision?"},
  {id: "ambiguity-requirements", competency: "Ambiguity", question: "Describe a project where the requirements were unclear.", followUp: "Which assumptions did you validate first?"},
  {id: "impact-improvement", competency: "Impact", question: "Tell me about an improvement you made that had a measurable result.", followUp: "How did you measure the impact and separate it from other changes?"},
  {id: "impact-user", competency: "Impact", question: "Describe a time understanding a user's needs changed your solution.", followUp: "What evidence showed the new approach was better?"},
  // Interim two-per-principle bank from migration 010, replaced by one entry per principle.
  {id: "customer-beyond-requirements", competency: "Customer Obsession", question: "Tell me about a time you went beyond the stated requirements to improve the experience for your users.", followUp: "How did you spot the problem from the user's point of view, and how did you confirm the change actually helped them?"},
  {id: "customer-tight-deadline", competency: "Customer Obsession", question: "Describe a time you had to meet a customer's needs under a tight deadline.", followUp: "What did you decide to include or leave out, and how did you know the customer was satisfied?"},
  {id: "ownership-beyond-scope", competency: "Ownership", question: "Tell me about a time you took on a problem that was outside your assigned responsibilities.", followUp: "Why did you decide it was yours to solve, and how did you keep your own work on track?"},
  {id: "ownership-production-issue", competency: "Ownership", question: "Tell me about a production issue you owned from investigation to fix.", followUp: "How did you find the root cause, and what did you change so a similar issue would not happen again?"},
  {id: "invent-simpler-solution", competency: "Invent and Simplify", question: "Tell me about a time you found a simpler way to solve a complex problem.", followUp: "How did you know the simpler design would hold up as the system grew?"},
  {id: "invent-new-approach", competency: "Invent and Simplify", question: "Describe a time you introduced a new tool or approach that your team was not used to.", followUp: "How did you prove it was better, and how did you address the team's concerns?"},
  {id: "curious-new-technology", competency: "Learn and Be Curious", question: "Tell me about a time you learned a new technology on your own because you were curious.", followUp: "How did you apply what you learned, and where did you find its limits?"},
  {id: "curious-beyond-daily-work", competency: "Learn and Be Curious", question: "Describe a time you explored something beyond your daily work and brought it back to your project.", followUp: "What changed in the project because of what you learned?"},
  {id: "trust-missed-commitment", competency: "Earn Trust", question: "Tell me about a time you made a commitment you later realized you could not keep.", followUp: "How did you tell the people affected, and what do you do differently now before committing?"},
  {id: "trust-cross-team", competency: "Earn Trust", question: "Describe a time you worked with another team or stakeholder to reach a shared outcome.", followUp: "Who made the final decision, and how did you build trust with them along the way?"},
  {id: "dive-deep-root-cause", competency: "Dive Deep", question: "Tell me about a time you had to dig deep into a system or data to find the root cause of a problem.", followUp: "What did the evidence tell you, and how did you rule out the other explanations?"},
  {id: "dive-deep-scalability", competency: "Dive Deep", question: "Describe a time you solved a difficult performance or scalability problem.", followUp: "How did you know your solution would work before committing to it, and how did you measure the improvement?"},
  {id: "backbone-disagree-lead", competency: "Have Backbone", question: "Tell me about a time you disagreed with your manager or tech lead.", followUp: "How did you make your case, and what would you have done if the decision had gone the other way?"},
  {id: "backbone-raise-risk", competency: "Have Backbone", question: "Describe a time you raised a risk that others wanted to postpone.", followUp: "What evidence did you use, and how did you reach a decision together?"},
  {id: "deliver-results-obstacle", competency: "Deliver Results", question: "Tell me about a time you delivered an important result despite a significant obstacle.", followUp: "What did you try that did not work, and how did you decide the solution was good enough?"},
  {id: "deliver-results-quality", competency: "Deliver Results", question: "Describe a time you kept improving a feature after it already worked.", followUp: "How did you measure the result, and did the team reuse your work afterward?"},
].map(q => ({...q, archived: true as const}));

export const questionById = (id: string): BehavioralQuestion | ArchivedBehavioralQuestion | undefined =>
  behavioralQuestions.find(q => q.id === id) || archivedBehavioralQuestions.find(q => q.id === id);
/** True for any question a saved session or story may reference, including retired ones. */
export const isKnownBehavioralQuestion = (id: string) => Boolean(questionById(id));

/**
 * The question that opens a session. A Leadership Principle opens with one of its sample questions,
 * chosen from the session id so text chat, voice and a resumed session all agree on it.
 */
export function behavioralOpeningQuestion(questionId: string, sessionId: string): string | undefined {
  const question = questionById(questionId);
  if (!question) return undefined;
  if ("archived" in question) return question.question;
  let hash = 0;
  for (const char of sessionId) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return question.sampleQuestions[hash % question.sampleQuestions.length];
}
