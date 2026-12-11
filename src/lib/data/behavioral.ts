import type { BehavioralQuestion } from "../types";

// One practice entry per Amazon Leadership Principle, with questions from the BQ question bank.
// Sample questions go only to the AI interviewer: one opens the session, the rest are alternate angles.
// The first OPENING_POOL sample questions choose the opening; keep them in place so earlier sessions keep theirs
// and add new questions after them.
export const behavioralQuestions: BehavioralQuestion[] = [
  {id: "customer-obsession", competency: "Customer Obsession", question: "Customer Obsession", description: "Start from what the customer needs and work backward, even when no one asked for it.", sampleQuestions: [
    "Tell me about a time you went beyond the stated requirements to improve the experience for your users.",
    "Describe a time you had to meet a customer's needs under a tight deadline.",
    "Tell me about a time you used customer feedback to change what you were building.",
    "Describe a time you had to balance what a customer asked for with what was technically right.",
    "Tell me about a time you had to deal with a difficult customer.",
    "Tell me about one of your projects where you put the customer first.",
    "Describe a time when a customer asked you for one thing, but you knew that they needed something else.",
    "Which company has the best customer service, and why?",
  ]},
  {id: "ownership", competency: "Ownership", question: "Ownership", description: "Act on behalf of the whole product, beyond your assigned tasks, and think long term.", sampleQuestions: [
    "Tell me about a time you took on a problem that was outside your assigned responsibilities.",
    "Tell me about a production issue you owned from investigation to fix.",
    "Describe a time you chose long-term quality over a short-term win.",
    "Tell me about a time you noticed a risk that no one else was addressing.",
    "Tell me about a time you did something at work that wasn't your responsibility or in your job description.",
    "Tell me about a time when you went over and above your job responsibilities to help the company.",
    "Tell me about a time when you had to make an important decision without approval from your boss.",
    "How would you make Amazon.com better?",
  ]},
  {id: "invent-and-simplify", competency: "Invent and Simplify", question: "Invent and Simplify", description: "Look for new and simpler ways of doing things, and bring the team along.", sampleQuestions: [
    "Tell me about a time you found a simpler way to solve a complex problem.",
    "Describe a time you introduced a new tool or approach that your team was not used to.",
    "Tell me about a process or piece of code you simplified, and what it changed.",
    "Describe a time you had to convince your team to try a new idea.",
    "Tell me about a time you redesigned a process, and why.",
    "Tell me about a time you solved a big problem in your company.",
    "Tell me about a time when you had a plan but ran into obstacles. What did you do about it?",
    "What is the most innovative idea you've ever had?",
    "Describe how you came up with an MVP or first phase in a long-term project.",
  ]},
  {id: "are-right-a-lot", competency: "Are Right, A Lot", question: "Are Right, A Lot", description: "Use strong judgment and good instincts, seek diverse perspectives, and work to disconfirm your beliefs.", sampleQuestions: [
    "Tell me how you deal with ambiguity.",
    "Tell me about a time when you were faced with a problem that had a number of possible solutions.",
    "Tell me about a time you applied judgment to a decision when data was not available.",
    "Tell me about a time you made a call that turned out to be wrong, and how you corrected it.",
  ]},
  {id: "learn-and-be-curious", competency: "Learn and Be Curious", question: "Learn and Be Curious", description: "Keep learning, explore new possibilities, and bring what you learn back to the work.", sampleQuestions: [
    "Tell me about a time you learned a new technology on your own because you were curious.",
    "Describe a time you explored something beyond your daily work and brought it back to your project.",
    "Tell me about the most recent thing you learned that changed how you work.",
    "Describe a time you questioned how something worked and dug in to understand it.",
    "Tell me about a time you had to learn something quickly.",
    "Tell me about your biggest career failure and what you learned from it.",
    "Tell me about a time you taught yourself a skill.",
    "Tell me about something you learned that made you better at your job.",
  ]},
  {id: "hire-and-develop-the-best", competency: "Hire and Develop the Best", question: "Hire and Develop the Best", description: "Raise the bar on every hire, recognize talent, and coach others to grow.", sampleQuestions: [
    "Tell me about a time you provided feedback that was helpful to a peer.",
    "Tell me about a time you hired or worked with people smarter than you.",
    "Tell me about a time you stepped in to help a struggling teammate.",
    "Who is the best person you have worked with, and what makes them the best?",
  ]},
  {id: "insist-on-the-highest-standards", competency: "Insist on the Highest Standards", question: "Insist on the Highest Standards", description: "Keep raising the bar, so defects do not get sent down the line and problems stay fixed.", sampleQuestions: [
    "Tell me about the most successful project you've done.",
    "Tell me about a project that you wish you had done better, and how you would do it differently today.",
    "Tell me about a time a goal was hard to achieve. What did you learn from that?",
    "How would you improve one of the projects on your resume if you had more time?",
  ]},
  {id: "think-big", competency: "Think Big", question: "Think Big", description: "Create and communicate a bold direction, and look around corners for new ways to serve customers.", sampleQuestions: [
    "Tell me about your most significant accomplishment. Why was it significant?",
    "Tell me about a time you proposed a non-intuitive solution to a problem, and how you saw that it required a different way of thinking.",
    "What was the largest project you've executed?",
    "Tell me about a time you set a goal well beyond what was asked and how you broke it into steps.",
  ]},
  {id: "bias-for-action", competency: "Bias for Action", question: "Bias for Action", description: "Speed matters: take calculated risks when a decision is reversible and does not need extensive study.", sampleQuestions: [
    "Tell me about a time you had to make an urgent decision without data.",
    "Tell me about a time when you launched a feature with known risks.",
    "Tell me about a time when you found an opportunity that no one else saw.",
    "Tell me about a time you had to work or make a decision quickly under a tight deadline.",
  ]},
  {id: "frugality", competency: "Frugality", question: "Frugality", description: "Accomplish more with less; constraints breed resourcefulness and invention.", sampleQuestions: [
    "Tell me about a time you successfully delivered a project with limited budget or resources.",
    "Tell me about the last time you found a way to keep an approach simple or to save on expenses.",
    "When managing a budget, what are some ways you get more out of less?",
    "Tell me about a time you reused an existing tool or system instead of building something new.",
  ]},
  {id: "earn-trust", competency: "Earn Trust", question: "Earn Trust", description: "Be candid, admit mistakes, and keep commitments so others can rely on you.", sampleQuestions: [
    "Tell me about a time you made a commitment you later realized you could not keep.",
    "Describe a time you worked with another team or stakeholder to reach a shared outcome.",
    "Tell me about a time you had to deliver bad news to a client or manager.",
    "Describe a time you received critical feedback and what you did with it.",
    "How do you earn trust with a team?",
    "Tell me about a piece of difficult feedback you received and how you handled it.",
    "A coworker constantly arrives late to a recurring meeting. What would you do?",
  ]},
  {id: "dive-deep", competency: "Dive Deep", question: "Dive Deep", description: "Stay close to the details, question the numbers, and find the real root cause.", sampleQuestions: [
    "Tell me about a time you had to dig deep into a system or data to find the root cause of a problem.",
    "Describe a time you solved a difficult performance or scalability problem.",
    "Tell me about a time the data told a different story than people expected.",
    "Describe the most complex technical problem you have debugged.",
    "Tell me about a project in which you had to dive deep into analysis.",
    "Tell me about the most complex problem you have worked on.",
    "Tell me about a time when you used a lot of data in a short period of time.",
  ]},
  {id: "have-backbone", competency: "Have Backbone", question: "Have Backbone", description: "Respectfully challenge decisions you disagree with, then commit once a decision is made.", sampleQuestions: [
    "Tell me about a time you disagreed with your manager or tech lead.",
    "Describe a time you raised a risk that others wanted to postpone.",
    "Tell me about a time you committed to a decision you disagreed with.",
    "Describe a time you pushed back on a request from a stakeholder.",
    "Tell me about a time you had a conflict with a coworker or manager and how you approached it.",
    "Tell me about a time your work was criticized.",
    "Tell me about a time when people on your team didn't agree with you.",
    "Tell me about a time you had a conflict with your team but decided to go ahead with their proposal.",
  ]},
  {id: "deliver-results", competency: "Deliver Results", question: "Deliver Results", description: "Focus on the outcomes that matter and deliver them with quality, despite setbacks.", sampleQuestions: [
    "Tell me about a time you delivered an important result despite a significant obstacle.",
    "Describe a time you kept improving a feature after it already worked.",
    "Tell me about a time you had to deliver under a tight deadline with limited resources.",
    "Describe a time you missed a goal and what you did about it.",
    "Tell me about a time the deadline for a project was earlier than you expected.",
    "Tell me about the most challenging project you ever worked on.",
    "Tell me about a time when you had to handle pressure.",
    "Tell me about a time when you had two deadlines at the same time. How did you manage the situation?",
    "How do you prioritize tasks in your current role?",
  ]},
  {id: "strive-to-be-earths-best-employer", competency: "Strive to be Earth's Best Employer", question: "Strive to be Earth's Best Employer", description: "Build a safer, more productive and more empathetic work environment where people can grow.", sampleQuestions: [
    "How do you manage a low performer on the team?",
    "Tell me about a time you went above and beyond for a teammate.",
    "Tell me about a time you saw an issue that would negatively impact your team. How did you deal with it?",
    "How do you identify a strong performer on the team and help their career growth?",
  ]},
  {id: "success-and-scale-bring-broad-responsibility", competency: "Success and Scale Bring Broad Responsibility", question: "Success and Scale Bring Broad Responsibility", description: "Be humble and thoughtful about the wider effects of your decisions, and leave things better than you found them.", sampleQuestions: [
    "Tell me about a time when you made a decision that impacted the team or the company.",
    "Tell me about a decision you made about your work that you regret now.",
    "Tell me about a time when you failed to do the right thing.",
    "Tell me about a time you considered the wider impact of your work on users or other teams before shipping.",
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

/** How many leading sample questions a session may open with. */
export const OPENING_POOL = 4;

/**
 * The question that opens a session. A Leadership Principle opens with one of its first sample questions,
 * chosen from the session id so text chat, voice and a resumed session all agree on it.
 */
export function behavioralOpeningQuestion(questionId: string, sessionId: string): string | undefined {
  const question = questionById(questionId);
  if (!question) return undefined;
  if ("archived" in question) return question.question;
  let hash = 0;
  for (const char of sessionId) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return question.sampleQuestions[hash % Math.min(OPENING_POOL, question.sampleQuestions.length)];
}
