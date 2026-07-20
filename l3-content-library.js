/* ============================================================
   THE SPEECH STUDIO — L3 LEADERSHIP, INFLUENCE & AUTHORITY
   CONTENT LIBRARY
   ============================================================
   Same structure as l1-content-library.js, same 9 scenarios —
   but written from the "Lead & Author" altitude: not just
   handling the situation, but setting the terms around it,
   leading others through it, or holding authority in it.
   Pure data, no AI, no cost per use.
   ============================================================ */

const L3_SCENARIOS = [

  // 1 ─────────────────────────────────────────────────────────
  {
    id: 'negotiation',
    title: 'High-stakes negotiation',
    voice: 'V',
    intro: 'At this level, negotiation is rarely just about your own outcome — you are often negotiating on behalf of a team, a budget, or a decision others will live with.',
    byColour: {
      'Red — driven': {
        script: "Open by naming the shared stake: \"Here's what's on the table for both of us, and here's where I need us to land.\"",
        technique: 'VOICE-V: Slow your close by one full beat — at this altitude, a fast close can read as steamrolling people who report to you, not just the other party.',
        watchFor: 'Winning the negotiation but losing the room — teams remember how a deal was won, not just that it was won.',
        confidenceMove: 'Before the next high-stakes negotiation, write down what you are willing to lose to keep the relationship intact.'
      },
      'Yellow — influential': {
        script: "Build the coalition before the room: \"I want us aligned before we walk in — here's the number, here's why.\"",
        technique: 'VOICE-O: Pre-brief your own side with the same structure you would use on the counterpart — charisma in the room means little if your own team is not aligned first.',
        watchFor: 'Winning over the room in the moment, then having your own side quietly walk back the deal afterward.',
        confidenceMove: 'Get one written confirmation from your own team before every high-stakes negotiation, not just verbal buy-in.'
      },
      'Green — steady': {
        script: "State the position calmly, but explicitly claim the authority to hold it: \"I'm the one making this call, and here's what we're proposing.\"",
        technique: 'VOICE-I: Explicitly name your own decision-making authority in the room — steady leaders often let ambiguity about who decides go unaddressed.',
        watchFor: 'Being so accommodating that the room defaults to whoever is loudest, undermining your own authority to close.',
        confidenceMove: 'Practice one sentence that names your decision authority out loud before the next high-stakes negotiation.'
      },
      'Blue — precise': {
        script: "Frame the walk-away clearly: \"Here is our floor, backed by this analysis, and here is what happens if we do not reach it.\"",
        technique: 'VOICE-O: State the walk-away consequence in one sentence, in human terms, not just numbers — at this altitude, people need to feel the stakes, not just see them.',
        watchFor: 'A watertight case that fails to move the room because it never connects to what the other side actually cares about.',
        confidenceMove: 'Translate your strongest data point into one sentence a non-expert in the room could repeat afterward.'
      }
    }
  },

  // 2 ─────────────────────────────────────────────────────────
  {
    id: 'conflict',
    title: 'Mediating conflict between others',
    voice: 'E',
    intro: 'Leadership conflict resolution is a different skill from personal conflict resolution — you are not a party to the dispute, you are the one setting the terms for how it gets resolved.',
    byColour: {
      'Red — driven': {
        script: "Open by naming your role, not a verdict: \"I'm not here to decide who's right — I'm here to get us to a working resolution.\"",
        technique: 'VOICE-E: Resist the pull to resolve it fast — mediation authority is eroded by rushing to a verdict before both sides feel heard.',
        watchFor: 'Turning mediation into arbitration — deciding a winner instead of facilitating a resolution both sides can live with.',
        confidenceMove: 'In your next mediation, let each side finish fully before you speak at all, even if the answer feels obvious early.'
      },
      'Yellow — influential': {
        script: "Set explicit ground rules before either side speaks: \"Here's how this conversation is going to go, and here's what we need out of it.\"",
        technique: 'VOICE-O: Structure the mediation itself — an agenda, not just a friendly conversation — so warmth does not drift into an unresolved chat.',
        watchFor: 'A warm, well-liked mediation that leaves the room feeling good but resolves nothing concrete.',
        confidenceMove: 'End every mediation you run with one written action item both sides agree to, even a small one.'
      },
      'Green — steady': {
        script: "Name the conflict directly rather than softening it: \"There's a real disagreement here, and it's my job to help us work through it, not around it.\"",
        technique: 'VOICE-I: State the conflict plainly at the outset — steady leaders often under-name the tension, which stalls resolution.',
        watchFor: 'Avoiding naming the real issue, which leaves both sides more frustrated by an unresolved mediation.',
        confidenceMove: 'Practice saying "the disagreement is X" in one sentence before your next mediation, without softening language.'
      },
      'Blue — precise': {
        script: "Anchor to shared facts first: \"Let's agree on what happened before we talk about what to do about it.\"",
        technique: 'VOICE-O: Separate the facts phase from the resolution phase explicitly — precision leaders can otherwise jump straight to a "correct" answer that neither side accepts.',
        watchFor: 'A technically fair resolution that neither side feels was actually heard, because emotion was skipped over.',
        confidenceMove: 'Add one sentence acknowledging how each side feels before moving to the facts.'
      }
    }
  },

  // 3 ─────────────────────────────────────────────────────────
  {
    id: 'interviews',
    title: 'Running the interview (as the interviewer)',
    voice: 'O',
    intro: 'On this side of the table, the skill shifts from answering well to reading accurately — and representing your organisation in the process.',
    byColour: {
      'Red — driven': {
        script: "Open with clarity on the format: \"Here's how this will go, so you know what to expect.\" — then let the candidate actually finish answers.",
        technique: 'VOICE-E: Deliberately hold back the follow-up question for one extra beat — Red interviewers often cut candidates off before their real answer lands.',
        watchFor: 'Dominating the interview energy so much the candidate never gets to show their own thinking.',
        confidenceMove: 'Practice counting to two silently after a candidate finishes speaking before you respond.'
      },
      'Yellow — influential': {
        script: "Keep rapport but track the scorecard: \"Great story — how did that specifically play out?\"",
        technique: 'VOICE-O: Write down one factual note after every answer, even in a warm conversation — otherwise strong rapport can bias the evaluation.',
        watchFor: 'Liking a candidate personally and letting that substitute for an accurate assessment of their skills.',
        confidenceMove: 'Score the candidate against the role\'s actual requirements before you let yourself form an overall impression.'
      },
      'Green — steady': {
        script: "Prepare questions in advance and use them consistently: \"I ask this of every candidate — walk me through a time when...\"",
        technique: 'VOICE-V: Practice asking a challenging follow-up question out loud beforehand — steady interviewers often avoid pressing when an answer is vague.',
        watchFor: 'Accepting a vague answer rather than pressing further, out of a wish to keep the exchange comfortable.',
        confidenceMove: 'Prepare one follow-up question in advance for every core interview question, and commit to actually asking it.'
      },
      'Blue — precise': {
        script: "Use a structured rubric, but soften delivery: \"Thanks for that — I want to dig one level deeper on the numbers.\"",
        technique: 'VOICE-C: Add a warm opening line before each question — precise interviewers can otherwise feel like an audit to the candidate.',
        watchFor: 'A rigorous, fair process that leaves candidates feeling interrogated rather than engaged.',
        confidenceMove: 'Open the interview with one genuinely human question before moving into the structured questions.'
      }
    }
  },

  // 4 ─────────────────────────────────────────────────────────
  {
    id: 'credit-theft',
    title: 'Building a reputation credit theft cannot touch',
    voice: 'I',
    intro: 'At leadership level, the goal shifts from reclaiming credit in the moment to building a visibility system so it structurally does not happen.',
    byColour: {
      'Red — driven': {
        script: "Build the habit publicly: \"Before we move on, I want to name whose idea this was.\" Do this for others, and it becomes culturally expected for you too.",
        technique: 'VOICE-I: Model the behaviour you want, rather than only defending your own credit — authority is built by setting the norm, not just enforcing it for yourself.',
        watchFor: 'Being known as someone who is quick to claim credit, which makes your own reclaiming moments look self-interested rather than fair.',
        confidenceMove: 'In your next three meetings, deliberately credit someone else\'s idea by name before anyone claims your own.'
      },
      'Yellow — influential': {
        script: "Build a visible track record: \"I've been documenting our wins as we go — here's what the last quarter actually looked like.\"",
        technique: 'VOICE-O: Create a standing visibility mechanism — a shared doc, a regular update — so credit is systemic, not dependent on remembering to speak up each time.',
        watchFor: 'Relying on charm and relationships to get credit informally, which breaks down the moment key relationships change.',
        confidenceMove: 'Set up one recurring, written record of contributions that exists independent of any single relationship.'
      },
      'Green — steady': {
        script: "Establish a team norm explicitly: \"Let's make it standard practice to name where ideas came from in our updates.\"",
        technique: 'VOICE-O: Turn a personal frustration into a team-wide process — steady leaders are well-positioned to make fairness structural rather than personal.',
        watchFor: 'Accepting quiet erosion of credit as just how things are, rather than using your position to change the norm.',
        confidenceMove: 'Propose one small process change this month that makes attribution a habit for the whole team, not just you.'
      },
      'Blue — precise': {
        script: "Keep a rigorous, shared record: \"Our project log shows the origin of each initiative — worth reviewing before the next round of reviews.\"",
        technique: 'VOICE-O: Make the documentation visible and shared, not just personally kept — precision only protects you if others can see it too.',
        watchFor: 'Keeping meticulous private records that never actually get seen or used when it matters.',
        confidenceMove: 'Share your existing tracking system with your team openly, rather than keeping it as a private just-in-case file.'
      }
    }
  },

  // 5 ─────────────────────────────────────────────────────────
  {
    id: 'silence-vs-speak',
    title: 'Speaking for others, not just yourself',
    voice: 'I',
    intro: 'Leadership adds a new dimension to this judgment call: sometimes silence costs not just you, but the people who cannot speak up themselves in that room.',
    byColour: {
      'Red — driven': {
        script: "Before speaking on someone else\'s behalf, check first: \"Do you want me to raise this, or would you rather do it yourself?\"",
        technique: 'VOICE-I: Ask permission before advocating for someone else — well-intentioned Red advocacy can unintentionally speak over the very person it means to support.',
        watchFor: 'Speaking for your team so often that they stop building the muscle to speak for themselves.',
        confidenceMove: 'In your next meeting, actively pass the floor to a quieter team member instead of raising their point yourself.'
      },
      'Yellow — influential': {
        script: "Use your visibility deliberately: \"I want to make sure [name]\'s point gets the airtime it deserves.\"",
        technique: 'VOICE-I: Use social capital as a tool to amplify others, not just to be liked yourself — this is a distinct leadership skill from personal charisma.',
        watchFor: 'Being the person everyone remembers speaking, even when amplifying someone else\'s point.',
        confidenceMove: 'Practice naming the original speaker explicitly every time you build on someone else\'s idea in a meeting.'
      },
      'Green — steady': {
        script: "Decide in advance what is non-negotiable to raise: \"There\'s one thing on this team\'s behalf I need to say before we close.\"",
        technique: 'VOICE-I: Pre-commit before high-stakes meetings to the one thing you will say for your team, regardless of how the room feels.',
        watchFor: 'Staying silent on something your team needed you to say, out of the same instinct that keeps you personally quiet.',
        confidenceMove: 'Ask your team directly, before key meetings, "is there anything you need me to raise on your behalf?"'
      },
      'Blue — precise': {
        script: "Speak with the team\'s data behind you: \"The team\'s numbers say X — I want that on the record.\"",
        technique: 'VOICE-O: Use aggregated team evidence, not just your own view, to justify speaking up on their behalf.',
        watchFor: 'Waiting for perfect information before advocating for the team, by which point the moment has passed.',
        confidenceMove: 'Set a rule: if the team raises something to you twice, you raise it upward within a week.'
      }
    }
  },

  // 6 ─────────────────────────────────────────────────────────
  {
    id: 'asking-for-help',
    title: 'Boundaries and delegation as a leader',
    voice: 'C',
    intro: 'At this altitude, "asking for help" often means learning to delegate and set boundaries without it reading as abdicating responsibility.',
    byColour: {
      'Red — driven': {
        script: "Delegate with clear ownership, not just a task dump: \"This is yours to own — here\'s the outcome I need, you decide the how.\"",
        technique: 'VOICE-C: Delegate outcomes, not just tasks — Red leaders often delegate the work but keep making the decisions, which defeats the point.',
        watchFor: 'Delegating in name only, then stepping back in and taking over the moment something moves slower than you would like.',
        confidenceMove: 'Pick one task this week to delegate fully, including the decision-making, and deliberately do not check in until the deadline.'
      },
      'Yellow — influential': {
        script: "Say no to new commitments with warmth but clarity: \"I care about this, and I can\'t take it on without dropping something else — what should give?\"",
        technique: 'VOICE-I: Make trade-offs explicit rather than quietly overcommitting to stay well-liked.',
        watchFor: 'Saying yes to everything to preserve goodwill, then burning out or under-delivering on all of it.',
        confidenceMove: 'Practice naming the specific trade-off out loud the next time you are tempted to say yes to something new.'
      },
      'Green — steady': {
        script: "Ask for support as a leadership decision, not a personal favour: \"I need another set of hands on this to hit our deadline.\"",
        technique: 'VOICE-C: Frame the ask around the team\'s outcome, not your own limitation — this often removes the reluctance to ask at all.',
        watchFor: 'Quietly absorbing extra work rather than delegating, to avoid feeling like you are burdening the team.',
        confidenceMove: 'Delegate one task this week that you would normally have just done yourself.'
      },
      'Blue — precise': {
        script: "Set boundaries with a clear reason, not an apology: \"I\'m not able to take this on without compromising the current deadline.\"",
        technique: 'VOICE-O: State the trade-off as a fact, not a personal failing — precision leaders can otherwise over-explain a boundary until it sounds negotiable.',
        watchFor: 'Justifying a boundary so thoroughly that it invites debate rather than being accepted as a decision.',
        confidenceMove: 'State your next boundary in one sentence, with one reason, and stop there.'
      }
    }
  },

  // 7 ─────────────────────────────────────────────────────────
  {
    id: 'saying-no',
    title: "Saying 'no' without eroding authority",
    voice: 'I',
    intro: 'A leader\'s "no" carries more weight — said poorly, it can feel arbitrary or cold; said well, it builds trust in your judgment.',
    byColour: {
      'Red — driven': {
        script: "Pair the no with the reasoning behind it: \"No, and here\'s the priority that\'s driving that decision.\"",
        technique: 'VOICE-V: Slow the delivery of a leadership \"no\" — a fast, blunt no from someone with authority can land harder than intended.',
        watchFor: 'A correct decision delivered so bluntly that the team hears it as dismissive of their effort.',
        confidenceMove: 'Add one sentence acknowledging the effort behind the request before delivering your next no.'
      },
      'Yellow — influential': {
        script: "Be warm but unambiguous: \"I know this matters to you, and the answer is no for now — here\'s why.\"",
        technique: 'VOICE-C: Make sure the actual decision is unmistakable even inside a warm delivery — leadership no\'s that are too soft get quietly reopened.',
        watchFor: 'A no delivered so gently that the team assumes it is still up for discussion.',
        confidenceMove: 'State your decision as a complete sentence with no hedging words ("maybe," "we\'ll see") attached.'
      },
      'Green — steady': {
        script: "Own the decision plainly: \"This isn\'t happening right now — that\'s my call, and here\'s the reasoning.\"",
        technique: 'VOICE-I: Explicitly claim ownership of the decision — steady leaders can otherwise phrase a no so passively it seems undecided.',
        watchFor: 'Phrasing a firm no as a tentative suggestion, which invites the team to keep pushing.',
        confidenceMove: 'Practice saying "my decision is" instead of "I think maybe" before your next difficult no.'
      },
      'Blue — precise': {
        script: "Give the constraint and the decision in one breath: \"Given the current capacity, the answer is no — we\'ll revisit next quarter.\"",
        technique: 'VOICE-O: Pair the reasoning with a clear timeframe, so the no reads as a decision, not an indefinite freeze.',
        watchFor: 'A well-reasoned no that leaves the team unclear on whether or when it might change.',
        confidenceMove: 'Always attach a timeframe or condition to a leadership no, even if it is simply "not this quarter."'
      }
    }
  },

  // 8 ─────────────────────────────────────────────────────────
  {
    id: 'presentations',
    title: 'Commanding the room',
    voice: 'V',
    intro: 'Executive presence in presentations is less about content polish and more about how much command and composure you project under scrutiny.',
    byColour: {
      'Red — driven': {
        script: "Open with authority, not urgency: \"Here\'s where we stand, and here\'s the decision I\'m asking you to make.\"",
        technique: 'VOICE-V: Deliberately lower your energy by 20% at the open — Red urgency reads as pressure in a room of senior stakeholders, not conviction.',
        watchFor: 'Projecting so much intensity that the room focuses on your energy instead of your point.',
        confidenceMove: 'Practice your opening line at a noticeably calmer pace than feels natural.'
      },
      'Yellow — influential': {
        script: "Use story to build trust, then land on a firm ask: \"Here\'s the context — and here\'s specifically what I need from this room today.\"",
        technique: 'VOICE-O: End with an explicit, singular ask — executive rooms reward clarity of ask over charisma of delivery.',
        watchFor: 'A likeable, engaging presentation that leaves the room unclear on what decision is actually being requested.',
        confidenceMove: 'Write your single ask as one sentence and say it exactly the same way at least twice in the presentation.'
      },
      'Green — steady': {
        script: "Hold the room with stillness, not just content: \"I want to walk you through three things, clearly, one at a time.\"",
        technique: 'VOICE-V: Practice deliberate pauses between points — stillness reads as command in senior rooms, more than volume does.',
        watchFor: 'Under-projecting authority by rushing through content to avoid holding the room\'s attention.',
        confidenceMove: 'Practice pausing for two full seconds after your most important sentence before continuing.'
      },
      'Blue — precise': {
        script: "Lead with the decision needed, not the full analysis: \"The recommendation is X — here is the essential evidence behind it.\"",
        technique: 'VOICE-O: BLUF at executive altitude means leading with the decision itself, with methodology available but not default.',
        watchFor: 'Losing a senior room in detail before ever stating what you are actually asking them to decide.',
        confidenceMove: 'Write your recommendation as the very first sentence of your next executive presentation, before any context.'
      }
    }
  },

  // 9 ─────────────────────────────────────────────────────────
  {
    id: 'qanda',
    title: 'Handling hostile questions from senior stakeholders',
    voice: 'O',
    intro: 'At leadership level, a tough question in front of senior stakeholders or media is a test of composure as much as content — and the room is watching how you handle it, not just what you answer.',
    byColour: {
      'Red — driven': {
        script: "Acknowledge before answering: \"That\'s a fair challenge — here\'s the direct answer.\"",
        technique: 'VOICE-E: Let a hostile question land fully before responding — a fast, forceful reply from a leader can read as defensiveness to a senior room.',
        watchFor: 'Treating a tough question as a threat to authority rather than a legitimate challenge to engage with.',
        confidenceMove: 'Practice pausing for a full two seconds before answering any challenging question in your next high-stakes meeting.'
      },
      'Yellow — influential': {
        script: "Answer directly first, context after: \"Short answer: X. Here\'s the reasoning if useful.\"",
        technique: 'VOICE-O: Resist the instinct to soften a hard answer with a story — senior rooms read directness as confidence, not the story around it.',
        watchFor: 'A warm, engaging answer that dodges the actual hard question being asked.',
        confidenceMove: 'Before responding to a tough question, silently confirm you are answering the exact question, not an easier adjacent one.'
      },
      'Green — steady': {
        script: "Take a beat, then answer with quiet authority: \"Let me answer that directly. The situation is X.\"",
        technique: 'VOICE-V: Project volume and pace deliberately in this moment — steady leaders can under-project exactly when authority is most needed.',
        watchFor: 'A composed, accurate answer delivered so quietly it fails to reassure a tense room.',
        confidenceMove: 'Practice answering a hard question out loud at a volume that feels slightly too loud — it usually lands as exactly right.'
      },
      'Blue — precise': {
        script: "Lead with the headline fact, then depth: \"The current status is X. Here is the detail behind that.\"",
        technique: 'VOICE-O: Give the one-sentence answer before the full analysis — senior rooms in a tense moment need the headline first, detail second.',
        watchFor: 'A fully accurate, thorough answer that the room experiences as evasive because the headline came too late.',
        confidenceMove: 'Practice compressing your most complex answer into one sentence before adding any supporting detail.'
      }
    }
  }

];

function getL3Content(scenarioId, colour) {
  const scenario = L3_SCENARIOS.find(s => s.id === scenarioId);
  if (!scenario) return null;
  return {
    title: scenario.title,
    voice: scenario.voice,
    intro: scenario.intro,
    ...scenario.byColour[colour]
  };
}

if (typeof module !== 'undefined') module.exports = { L3_SCENARIOS, getL3Content };
