// Shared by index.html and one-pager.html. Raw groups: items are [title, guiding question]; numbering (1..62) is assigned by each page.
const GROUPS = [
  { id: "individual", level: "The individuals", short: "Individual", title: "Individual characteristics and functioning", color: "#0d9488", items: [
    ["Dispositional traits", "How do I naturally tend to think, feel, and behave?"],
    ["Cognitive characteristics", "How do I process information, recognize patterns, and make sense of the world?"],
    ["Functional needs", "What conditions enable me to function effectively and sustainably?"],
    ["Personal preferences", "What ways of working do I personally enjoy or find comfortable?"],
    ["Agentic disposition", "How inclined am I to initiate action and influence events?"],
    ["Self-efficacy", "How confident am I in my ability to produce desired outcomes?"]
  ]},
  { id: "values", level: "The individuals", short: "Values & beliefs", title: "Values and beliefs about the social world", color: "#2563eb", items: [
    ["Personal values", "What do I consider important and desirable in life?"],
    ["Work values", "What qualities do I value in work and working environments?"],
    ["Social trust / cynicism", "What do I believe about the intentions and trustworthiness of other people?"],
    ["Social complexity", "Do I believe human behavior is situational and that there are multiple legitimate ways to achieve outcomes?"],
    ["Reward for application", "To what extent do I believe effort, knowledge, and persistence produce desirable outcomes?"],
    ["Beliefs about control", "To what extent do I believe people can influence their circumstances?"],
    ["Individualism / collectivism", "How do I understand the relationship between individual and collective interests?"]
  ]},
  { id: "philosophies", level: "The individuals", short: "Philosophies", title: "Philosophies of work and collaboration", color: "#7c3aed", items: [
    ["Team orientation", "To what extent do I value working collectively rather than independently?"],
    ["Instrumental beliefs about collaboration", "What do I believe makes collaboration effective?"],
    ["Implicit leadership theory", "What do I believe good leaders do?"],
    ["Implicit followership theory", "What do I believe good employees and contributors do?"],
    ["Role orientation", "What do I consider within my sphere of responsibility?"],
    ["Individual vs. collective responsibility", "What should individuals take responsibility for, and what should we take responsibility for together?"],
    ["Collective efficacy", "How confident am I in our ability to produce outcomes together?"],
    ["Philosophy of agency", "Where do I believe agency comes from, and what enables people to exercise it?"],
    ["Philosophy of work design", "What conditions do I believe we should create for other people to do their work?"]
  ]},
  { id: "structure", level: "The individuals", short: "Structure", title: "Relationship with collective structure", color: "#ea580c", items: [
    ["Degree", "How much structure do I prefer, and how explicit and prescriptive should it be?"],
    ["Authority", "Who should have the legitimacy to establish and modify the structure?"],
    ["Participation", "How and to what extent do I want to be involved in shaping it?"],
    ["Utility", "What is worth structuring, and under what circumstances?"],
    ["Conception", "How do I understand the structure to be a rule, commitment, experiment, working agreement, scaffold, or something else?"],
    ["Malleability", "How readily should the structure change, and how much discretion should people have in departing from it?"]
  ]},
  { id: "moral", level: "The individuals", short: "Moral frameworks", title: "Moral frameworks and orientations", color: "#db2777", items: [
    ["Care orientation", "How much moral weight do I attach to preventing harm and alleviating suffering?"],
    ["Fairness orientation", "How much moral weight do I attach to fairness and reciprocity?"],
    ["Loyalty orientation", "How much moral weight do I attach to allegiance and obligations to the group?"],
    ["Authority orientation", "How much moral weight do I attach to respecting hierarchy and legitimate authority?"],
    ["Sanctity orientation", "How much moral weight do I attach to purity, sanctity, and avoiding degradation?"],
    ["Justice sensitivity", "How readily do I notice injustice, and how strongly do I react to it?"],
    ["Conception of justice", "What do I actually believe constitutes fair treatment?"],
    ["Moral consistency", "How readily am I willing to compromise a principle in response to circumstances or incentives?"],
    ["Moral impartiality", "To what extent does my relationship with someone influence how I apply moral principles?"]
  ]},
  { id: "experience", level: "The individuals", short: "Experience & identity", title: "Experience, identity, and interpretation", color: "#ca8a04", items: [
    ["Accumulated experiences", "What have my experiences taught me about work, people, institutions, and collaboration?"],
    ["Cultural and professional socialization", "What assumptions about work have I absorbed from the communities and institutions I\u2019ve belonged to?"],
    ["Identity and narrative identity", "How do I understand who I am, and how do I make sense of my experiences in relation to others?"]
  ]},
  { id: "relationships", level: "The relationships", short: "Relationships", title: "Relationships between people", color: "#0891b2", items: [
    ["Mutual trust", "How much do we trust each other, and what is that trust based on?"],
    ["Shared history", "What have we been through together, and how does that history shape what we expect now?"],
    ["Interdependence", "How much do we depend on each other to get our work done, and in what ways?"],
    ["Power differentials", "Who holds more power in this relationship, and how does that shape what each of us says and does?"],
    ["Expectations of each other", "What do we expect from one another, and how clearly have we shared those expectations?"]
  ]},
  { id: "collective", level: "The collective", short: "Collective", title: "The collective: how the group works", color: "#16a34a", items: [
    ["Emergent norms", "What unwritten rules have emerged about how we do things here?"],
    ["Group identity", "How strongly do we see ourselves as a “we”, and who counts as part of it?"],
    ["Interaction patterns", "What recurring patterns shape how we communicate, coordinate, and decide together?"],
    ["Psychological safety", "How safe is it for us to speak up, admit mistakes, and disagree?"],
    ["Collective capabilities", "What can we do together that none of us could do alone, and what are we missing?"]
  ]},
  { id: "situation", level: "The situation", short: "Situation", title: "The situation we are in", color: "#dc2626", items: [
    ["Time pressure", "How much time do we have, and how does the clock change the way we work together?"],
    ["Stakes", "What is at risk if this goes badly, and for whom?"],
    ["Uncertainty", "How much of what we need to know is unknown or changing?"],
    ["Novelty", "How new is this work, or this problem, to us?"],
    ["Complexity", "How many interdependent parts, people, and considerations does this work involve?"],
    ["Available resources", "What time, money, tools, information, and support do we actually have?"],
    ["Nature of the work", "What kind of work is this, and what does it demand of the people doing it?"]
  ]},
  { id: "environment", level: "The wider environment", short: "Environment", title: "The wider environment", color: "#475569", items: [
    ["Incentives", "What does the system reward and punish, and how does that affect how we work together?"],
    ["Organizational structures", "How do reporting lines, roles, teams, and processes shape who works with whom?"],
    ["Institutional history", "What past decisions, reorganizations, and events does this organization carry, and how do they shape what is possible now?"],
    ["Culture", "What values and assumptions in the wider organization or society shape what counts as normal here?"],
    ["Economic pressures", "What market, funding, and economic forces press on us, and how do they filter down into our work?"]
  ]}
];
