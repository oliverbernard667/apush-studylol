"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen, Clock, Trophy, Flame, Target, MessageCircle, X, Send,
  ChevronRight, ChevronLeft, Check, AlertCircle, Sparkles, Award,
  Map, Layers, FileText, Zap, TrendingUp, Star, Pause, Play, RotateCcw,
  GraduationCap, Scroll, Landmark, Brain, Lightbulb, ArrowRight, Lock,
  CheckCircle2, Circle, BarChart3, Calendar, Flag, Feather
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, AreaChart, Area } from "recharts";

// ==================== DATA ====================

const UNITS = [
  {
    id: 1, period: "1491–1607", title: "Early Contact", color: "from-amber-900/40 to-amber-700/20",
    topics: ["Native peoples", "Columbian Exchange", "Spanish colonies", "Early labor"],
    weight: "4–6%",
    bigIdea: "When Europeans arrived in 1492, two worlds that had been separate for thousands of years collided. Everything changed — for everyone.",
    keyPeople: ["Christopher Columbus", "Hernán Cortés", "Bartolomé de las Casas"],
    mustKnow: [
      "Before 1492, Native peoples lived in many different societies. Pueblo people built towns in the Southwest. Eastern tribes farmed corn. Plains tribes followed bison.",
      "After contact, diseases like smallpox killed millions of Native people who had no immunity.",
      "New foods traveled both ways: corn and potatoes went to Europe; horses and wheat came to the Americas. This is called the Columbian Exchange.",
      "Spain forced Native people to work on farms and in mines under a system called encomienda."
    ],
    essayAngles: ["How Native societies changed after contact", "Comparing Spanish and English colonies", "The Columbian Exchange's effects"]
  },
  {
    id: 2, period: "1607–1754", title: "Colonial America", color: "from-emerald-900/40 to-emerald-700/20",
    topics: ["Chesapeake & New England", "Trade routes", "Great Awakening", "Self-government"],
    weight: "6–8%",
    bigIdea: "English colonies grew up very different from each other. The South farmed tobacco with enslaved labor. New England built towns around churches. These differences would matter a lot later.",
    keyPeople: ["John Smith", "John Winthrop", "Anne Hutchinson", "Jonathan Edwards"],
    mustKnow: [
      "Southern colonies grew tobacco and tobacco needed lots of workers. At first, indentured servants did the work. Later, enslaved Africans did.",
      "New England was different: small farms, fishing, shipbuilding, town meetings, and strict Puritan religion.",
      "Bacon's Rebellion in 1676 scared rich landowners. After that, they shifted from servants to enslaved Africans for labor.",
      "The First Great Awakening was a religious revival. Traveling preachers got huge crowds excited. It made people more willing to question authority."
    ],
    essayAngles: ["How colonies developed differently by region", "Why slavery grew", "How religion shaped colonial life"]
  },
  {
    id: 3, period: "1754–1800", title: "Revolution & Founding", color: "from-rose-900/40 to-rose-700/20",
    topics: ["French & Indian War", "Declaration of Independence", "Articles of Confederation", "Constitution"],
    weight: "10–17%",
    bigIdea: "America fought for independence and built a new kind of government — one based on ideas like liberty and consent of the governed. But it left big questions unanswered, especially about slavery.",
    keyPeople: ["George Washington", "Thomas Jefferson", "Alexander Hamilton", "James Madison", "Abigail Adams"],
    mustKnow: [
      "Britain won the French and Indian War (1763) but went into debt. To pay for it, they taxed the colonies. Colonists got angry.",
      "The Declaration of Independence (1776) said all men are created equal and have rights to life, liberty, and the pursuit of happiness.",
      "The first government (Articles of Confederation) was too weak. Shays's Rebellion showed it couldn't handle problems.",
      "The Constitution (1787) created a stronger government with three branches. It also made compromises with slavery — like counting enslaved people as 3/5 of a person."
    ],
    essayAngles: ["Why the colonies revolted", "Comparing the Articles to the Constitution", "How the Revolution affected women, enslaved people, and Native Americans"]
  },
  {
    id: 4, period: "1800–1848", title: "Early Republic", color: "from-blue-900/40 to-blue-700/20",
    topics: ["Market Revolution", "Jacksonian era", "Religious revival", "Reform movements"],
    weight: "10–17%",
    bigIdea: "America changed fast. New machines, new transportation, new religious movements, and new political parties all reshaped daily life. But slavery kept growing too — and would soon tear the country apart.",
    keyPeople: ["Andrew Jackson", "Henry Clay", "Frederick Douglass", "Elizabeth Cady Stanton"],
    mustKnow: [
      "Canals (like the Erie Canal in 1825) and railroads connected the country. People could ship goods and travel like never before.",
      "Andrew Jackson expanded voting rights for white men but forced Native Americans off their land. The Trail of Tears killed thousands of Cherokee.",
      "A religious revival called the Second Great Awakening inspired reform: ending slavery, banning alcohol, women's rights.",
      "Seneca Falls Convention (1848) was the first big meeting for women's rights. It used the Declaration of Independence as a model."
    ],
    essayAngles: ["How new technology changed life", "Reform movements and their goals", "Was Jacksonian democracy really democratic?"]
  },
  {
    id: 5, period: "1844–1877", title: "Civil War & Reconstruction", color: "from-red-900/50 to-red-700/20",
    topics: ["Westward expansion", "Slavery debate", "Civil War", "Reconstruction"],
    weight: "10–17%",
    bigIdea: "The fight over slavery in new territories led to civil war. The North won. Slavery ended. But then, white violence and political deals undid most of the gains for Black Americans within just 12 years.",
    keyPeople: ["Abraham Lincoln", "Frederick Douglass", "Harriet Tubman", "Ulysses S. Grant"],
    mustKnow: [
      "Disagreements about slavery in new western states kept getting bigger: Compromise of 1850, Kansas-Nebraska Act, Dred Scott.",
      "Lincoln won the 1860 election. Southern states left the Union and the Civil War began (1861–1865). About 750,000 people died.",
      "The Emancipation Proclamation (1863) freed enslaved people in Confederate areas. The 13th Amendment (1865) ended slavery everywhere.",
      "Reconstruction tried to rebuild the South and protect Black rights. Three new amendments passed: 13th (no slavery), 14th (citizenship and equal rights), 15th (Black men can vote).",
      "By 1877, white violence and a political deal ended Reconstruction. Jim Crow laws and segregation began."
    ],
    essayAngles: ["Was the Civil War a turning point for Black Americans?", "Why did Reconstruction fail?", "Compare the goals of the North and South"]
  },
  {
    id: 6, period: "1865–1898", title: "Industrialization", color: "from-orange-900/40 to-orange-700/20",
    topics: ["Gilded Age", "Labor unions", "Populism", "Westward expansion"],
    weight: "10–17%",
    bigIdea: "Factories, railroads, and big business transformed America. A few people got incredibly rich. Most workers got cheap wages and dangerous jobs. Farmers and workers fought back — but mostly lost.",
    keyPeople: ["Andrew Carnegie", "John D. Rockefeller", "Samuel Gompers", "William Jennings Bryan", "Ida B. Wells"],
    mustKnow: [
      "Big businesses called trusts (Standard Oil, US Steel) controlled whole industries. They made huge profits.",
      "Workers tried to organize unions. Most strikes failed because the government and courts sided with business owners.",
      "Farmers formed the Populist movement. They wanted things like free silver coinage, the income tax, and direct election of senators. Many of their ideas became law later.",
      "The U.S. government took Native land through the Dawes Act (1887) and ended Native armed resistance at Wounded Knee (1890)."
    ],
    essayAngles: ["How the federal government's role changed", "Worker and farmer movements", "Was the 'New South' really new?"]
  },
  {
    id: 7, period: "1890–1945", title: "Becoming a World Power", color: "from-indigo-900/40 to-indigo-700/20",
    topics: ["Progressive Era", "World War I", "Great Depression", "World War II"],
    weight: "10–17%",
    bigIdea: "Through reforms, two world wars, and a massive economic crash, America became a global superpower. The federal government's role in everyday life also grew bigger than ever before.",
    keyPeople: ["Theodore Roosevelt", "Woodrow Wilson", "Franklin D. Roosevelt", "Eleanor Roosevelt", "W.E.B. Du Bois"],
    mustKnow: [
      "Progressive reformers attacked corruption, regulated food and drugs, gave women the right to vote (19th Amendment, 1920), and broke up some trusts.",
      "World War I (1917–1918): U.S. helped win, but the Senate rejected the peace treaty. America retreated from world affairs.",
      "The 1920s brought consumer culture, the Harlem Renaissance, and immigration limits.",
      "The Great Depression started in 1929. Unemployment hit 25%. FDR's New Deal created Social Security, jobs programs, and protections for workers.",
      "World War II (1941–1945): Pearl Harbor brought the U.S. in. The U.S. emerged as a superpower. But Japanese Americans were unfairly imprisoned."
    ],
    essayAngles: ["Was the New Deal a turning point?", "Progressive reforms — who got included, who didn't?", "How did WWII change America at home?"]
  },
  {
    id: 8, period: "1945–1980", title: "Postwar America", color: "from-purple-900/40 to-purple-700/20",
    topics: ["Cold War", "Civil Rights", "Vietnam", "Counterculture"],
    weight: "10–17%",
    bigIdea: "The Cold War with the Soviet Union shaped American life for 45 years. At home, the Civil Rights Movement won huge victories. By the late 1970s, faith in government had been shaken by Vietnam and Watergate.",
    keyPeople: ["Harry Truman", "Lyndon B. Johnson", "Richard Nixon", "Martin Luther King Jr.", "Malcolm X", "Betty Friedan"],
    mustKnow: [
      "Containment was the U.S. strategy: stop the Soviet Union from expanding. This led to the Marshall Plan, NATO, and wars in Korea and Vietnam.",
      "Civil Rights Movement: Brown v. Board (1954) ended school segregation. The Civil Rights Act (1964) and Voting Rights Act (1965) ended legal segregation and protected Black voting.",
      "LBJ's Great Society created Medicare and Medicaid (1965) and reformed immigration.",
      "The Vietnam War divided the country. Watergate forced Nixon to resign (1974). Trust in government dropped."
    ],
    essayAngles: ["How fast did Civil Rights actually change life?", "How did the Cold War affect Americans at home?", "Why did liberalism rise and fall?"]
  },
  {
    id: 9, period: "1980–Present", title: "Modern America", color: "from-slate-700/40 to-slate-600/20",
    topics: ["Reagan era", "End of Cold War", "Globalization", "21st century"],
    weight: "4–6%",
    bigIdea: "Conservatives reshaped politics. The Cold War ended. The Internet, globalization, and 9/11 reshaped daily life and foreign policy. Politics became more divided.",
    keyPeople: ["Ronald Reagan", "Bill Clinton", "George W. Bush", "Barack Obama"],
    mustKnow: [
      "Reagan cut taxes, deregulated business, and built up the military. Conservatives shaped politics for a generation.",
      "The Berlin Wall fell in 1989. The Soviet Union dissolved in 1991. The Cold War was over.",
      "The 1990s brought NAFTA, the internet boom, and ethnic conflicts overseas.",
      "9/11 (2001) led to wars in Afghanistan and Iraq. The 2008 financial crisis caused a deep recession. Obama became the first Black president in 2009."
    ],
    essayAngles: ["The conservative movement from the 1960s to the 1990s", "America's role after the Cold War", "How globalization changed American workers"]
  }
];

const TIMELINE_EVENTS = [
  { year: 1492, event: "Columbus reaches the Americas", unit: 1,
    summary: "Christopher Columbus, sailing for Spain, landed in the Bahamas. He thought he had reached India.",
    significance: "This started over 500 years of European contact with the Americas. It led to the Columbian Exchange, the conquest of Native peoples, and the slave trade.",
    apTip: "Don't call this 'discovery.' For the millions of Native people already living here, contact meant disease, conquest, and loss. Use words like 'arrival' or 'contact' instead." },
  { year: 1607, event: "Jamestown founded", unit: 2,
    summary: "English settlers built Jamestown, the first lasting English town in North America. Many died early on. Tobacco saved the colony.",
    significance: "Tobacco needed lots of workers. This led to the system of indentured servants, and later to enslaved African workers.",
    apTip: "Use Jamestown to show that money — not just freedom or religion — shaped early America." },
  { year: 1620, event: "Mayflower Compact signed", unit: 2,
    summary: "Pilgrims on the Mayflower agreed to govern themselves by majority rule before they got off the ship. They settled at Plymouth.",
    significance: "This was an early example of self-government in America. New England town meetings later worked the same way.",
    apTip: "Pair with John Winthrop's 'City Upon a Hill' speech (1630) when you write about religion's role in early America." },
  { year: 1754, event: "French & Indian War begins", unit: 3,
    summary: "Britain and France fought over land in North America. Britain won in 1763 and gained Canada.",
    significance: "Britain went into debt from the war. To pay it back, they taxed the colonies. That made colonists angry — and led to the Revolution.",
    apTip: "Many students forget this is what caused the Revolution. The chain is: war debt → taxes → resistance → independence." },
  { year: 1776, event: "Declaration of Independence", unit: 3,
    summary: "Thomas Jefferson wrote that all men are created equal and that governments get their power from the people. The colonies declared independence from Britain.",
    significance: "These ideas inspired revolutions around the world. They also gave later movements — abolition, women's rights, civil rights — a powerful argument to use.",
    apTip: "The line 'all men are created equal' has been used by every reform movement since. Trace that thread for a strong essay." },
  { year: 1787, event: "Constitutional Convention", unit: 3,
    summary: "55 delegates met in Philadelphia and wrote the U.S. Constitution. It created a stronger government with three branches.",
    significance: "The Constitution is the longest-lasting written constitution in the world. But it included compromises that protected slavery — and those compromises eventually led to civil war.",
    apTip: "Don't treat the Constitution as perfect. Pointing out its compromises (like the 3/5 Compromise) shows higher-level thinking." },
  { year: 1803, event: "Louisiana Purchase", unit: 4,
    summary: "President Jefferson bought a huge piece of land from France for $15 million. It doubled the size of the United States.",
    significance: "This opened the West for settlement and brought up new fights about whether slavery would spread there.",
    apTip: "Jefferson believed in a small, strict government — but he stretched the rules to buy this land. This contradiction is great essay material." },
  { year: 1823, event: "Monroe Doctrine", unit: 4,
    summary: "President Monroe told Europe to stay out of the Western Hemisphere. America would handle its own neighborhood.",
    significance: "This idea shaped U.S. foreign policy for over 100 years. Later presidents used it to justify many actions in Latin America.",
    apTip: "You can connect this to later events like the Spanish-American War, Cold War interventions, even the Cuban Missile Crisis." },
  { year: 1848, event: "Seneca Falls Convention", unit: 4,
    summary: "Elizabeth Cady Stanton and Lucretia Mott led the first big women's rights meeting. Their Declaration of Sentiments said 'all men AND WOMEN are created equal.'",
    significance: "This started the organized women's rights movement. But women didn't get the vote until 1920 — that's 72 years later.",
    apTip: "Many of the same people worked on abolition and women's rights. Both came from the religious revival of the Second Great Awakening." },
  { year: 1861, event: "Civil War begins", unit: 5,
    summary: "Confederate forces fired on Fort Sumter in April. The war between North and South lasted four years and killed about 750,000 people.",
    significance: "The Civil War ended slavery, settled the question of whether states could leave the Union, and made the federal government more powerful.",
    apTip: "Don't say the war was about 'states' rights' alone. The states' rights they were fighting for was the right to keep slavery." },
  { year: 1863, event: "Emancipation Proclamation", unit: 5,
    summary: "Lincoln's order freed enslaved people in Confederate areas. It didn't free people in Union states that allowed slavery.",
    significance: "It changed the war into a fight against slavery. It also let Black men join the Union army. About 180,000 did.",
    apTip: "Always note its limits — it didn't free everyone. That kind of nuance earns you the complexity point on essays." },
  { year: 1865, event: "13th Amendment ratified", unit: 5,
    summary: "This amendment ended slavery in the entire United States. It had one exception: punishment for a crime.",
    significance: "It was the first of three Reconstruction amendments. The exception clause has shaped debates about the criminal justice system ever since.",
    apTip: "Mentioning the exception in the 13th Amendment shows you actually read it. That's the kind of detail that earns top scores." },
  { year: 1896, event: "Plessy v. Ferguson", unit: 6,
    summary: "The Supreme Court ruled that segregation was legal as long as facilities were 'separate but equal.' They almost never were.",
    significance: "This ruling allowed Jim Crow segregation across the South for 58 years, until Brown v. Board reversed it in 1954.",
    apTip: "Note that Justice Harlan wrote a famous dissent saying 'our Constitution is color-blind.' Citing his dissent shows depth." },
  { year: 1917, event: "U.S. enters WWI", unit: 7,
    summary: "President Wilson asked Congress to declare war on Germany after German submarines attacked U.S. ships and the Zimmermann Telegram was discovered.",
    significance: "American troops helped end the war in 1918. But the Senate rejected the peace treaty, and the U.S. went back to staying out of European affairs.",
    apTip: "Wilson said America was fighting to 'make the world safe for democracy' — but at the same time, the government jailed people for criticizing the war. That irony is essay gold." },
  { year: 1929, event: "Stock market crash", unit: 7,
    summary: "On October 29 (Black Tuesday), the stock market crashed. This started the Great Depression. Unemployment hit 25% by 1933.",
    significance: "The Depression destroyed faith in laissez-faire (hands-off) economics. It opened the door to the New Deal, which expanded government's role for good.",
    apTip: "The crash didn't cause the Depression alone. Real causes include unequal wealth, weak banks, and bad farm policy." },
  { year: 1941, event: "Pearl Harbor attacked", unit: 7,
    summary: "Japan attacked the U.S. naval base at Pearl Harbor on December 7. Over 2,400 Americans died. The U.S. entered World War II the next day.",
    significance: "Pearl Harbor ended American isolation. It also led to the unfair imprisonment of Japanese Americans during the war.",
    apTip: "Connect to Korematsu v. U.S. (1944) and the 1988 government apology. This shows a pattern: in wartime, civil rights often shrink." },
  { year: 1954, event: "Brown v. Board of Education", unit: 8,
    summary: "The Supreme Court ruled (unanimously) that segregated schools are unconstitutional. This overturned Plessy v. Ferguson.",
    significance: "Brown was the legal foundation of the Civil Rights Movement. But many Southern states resisted, so real integration took years.",
    apTip: "The Court ordered integration 'with all deliberate speed' — vague language that let the South delay. That detail wins points." },
  { year: 1965, event: "Voting Rights Act", unit: 8,
    summary: "This law banned literacy tests and let federal officials watch elections in places with histories of discrimination. Black voter registration in the South shot up.",
    significance: "It was the most effective civil rights law of the 1900s. The Supreme Court weakened part of it in 2013 (Shelby County v. Holder).",
    apTip: "Pair with the Civil Rights Act (1964) and immigration reform (1965) to show LBJ's Great Society as one connected push." },
  { year: 1989, event: "Berlin Wall falls", unit: 9,
    summary: "East Germans flooded through the Berlin Wall after a confused announcement about free travel. The Soviet Union dissolved by 1991.",
    significance: "The Cold War ended. The U.S. became the world's only superpower.",
    apTip: "Don't give Reagan all the credit. The Soviet system was crumbling on its own. Gorbachev's reforms and protest movements in Eastern Europe mattered too." },
  { year: 2001, event: "September 11 attacks", unit: 9,
    summary: "Al-Qaeda terrorists hijacked planes and attacked the World Trade Center and Pentagon. Almost 3,000 people died.",
    significance: "The attacks led to the War on Terror, wars in Afghanistan and Iraq, and the Patriot Act. They reshaped American foreign policy and civil liberties.",
    apTip: "Connect 9/11 to a longer pattern: in wartime, the U.S. has often limited civil liberties (Lincoln, Wilson, FDR, post-9/11)." }
];

const FLASHCARDS = [
  { term: "Mercantilism", def: "An old economic idea: colonies exist to make their home country rich. Colonies should send raw materials to the homeland and buy finished goods back.", unit: 2,
    example: "Britain's Navigation Acts (starting 1651) said colonies could only ship goods on English ships and only to England.",
    connections: "These rules made colonists angry and led to lots of smuggling. After the Revolution, America moved toward free trade." },
  { term: "Manifest Destiny", def: "A 1800s belief that America was meant by God to expand all the way across the continent.", unit: 4,
    example: "John O'Sullivan came up with the term in 1845. It was used to justify taking Texas, fighting Mexico, and pushing Native Americans off their land.",
    connections: "Each new state raised the same fight: would it allow slavery? This led to the Civil War." },
  { term: "Reconstruction Amendments", def: "Three amendments after the Civil War: 13th ended slavery, 14th gave citizenship and equal rights, 15th gave Black men the vote.", unit: 5,
    example: "The 14th Amendment's 'equal protection' clause was used 86 years later in Brown v. Board (1954) to end school segregation.",
    connections: "Their promises were ignored for almost 100 years — until the Civil Rights Movement made them real." },
  { term: "Gilded Age", def: "Mark Twain's name for the late 1800s — when America looked rich and shiny on the outside but had deep problems underneath.", unit: 6,
    example: "Carnegie and Rockefeller got insanely rich. Meanwhile, immigrant workers lived in crowded apartments and worked 12-hour days.",
    connections: "The problems of the Gilded Age led to the Populist movement and then the Progressive Era reforms." },
  { term: "Populism", def: "A late-1800s movement of farmers and workers who wanted government to help them against big business and banks.", unit: 6,
    example: "The 1892 Omaha Platform demanded an income tax, direct election of senators, and the 8-hour workday. Most of these became law later.",
    connections: "William Jennings Bryan's 'Cross of Gold' speech captured the movement. He lost in 1896, but Populist ideas lived on through the Progressives." },
  { term: "Square Deal", def: "Theodore Roosevelt's plan: protect consumers, save the environment, and control giant corporations.", unit: 7,
    example: "Pure Food and Drug Act (1906), Meat Inspection Act (1906), and lots of new national parks and monuments.",
    connections: "This started the idea that the federal government should regulate businesses for the public good — an idea expanded by FDR's New Deal." },
  { term: "New Deal", def: "FDR's response to the Great Depression. A bunch of programs to provide relief, recovery, and reform between 1933 and 1939.", unit: 7,
    example: "Social Security (1935), the Wagner Act protecting unions (1935), the FDIC for bank deposits, and the WPA for jobs.",
    connections: "The New Deal made the federal government a permanent part of economic life. Social Security still exists today and is politically untouchable." },
  { term: "Containment", def: "America's Cold War strategy: stop the Soviet Union from spreading communism into new countries.", unit: 8,
    example: "George Kennan's 'Long Telegram' (1946) → Truman Doctrine (1947) → Marshall Plan (1948) → NATO (1949) → Korea → Vietnam.",
    connections: "Containment shaped American foreign policy for 45 years (1946–1991). Different presidents used it in different ways." },
  { term: "Great Society", def: "President LBJ's 1960s plan to fight poverty, expand civil rights, and help with healthcare and education.", unit: 8,
    example: "Civil Rights Act (1964), Voting Rights Act (1965), Medicare and Medicaid (1965), immigration reform (1965).",
    connections: "It was the biggest expansion of government since the New Deal. Vietnam War costs and a political backlash limited what could be done." }
];

const COURT_CASES = [
  { case: "Marbury v. Madison (1803)", ruling: "The Supreme Court can throw out laws that go against the Constitution. This power is called 'judicial review.'",
    background: "When Adams left office, he tried to appoint a bunch of judges quickly. Madison (Jefferson's Secretary of State) refused to deliver one of the appointments. Marbury sued.",
    impact: "Chief Justice John Marshall figured out a clever solution that gave the Supreme Court huge new power. The Court became equal to Congress and the President.",
    apTip: "This case made every later Supreme Court ruling possible. Without judicial review, no Brown v. Board, no Roe v. Wade." },
  { case: "McCulloch v. Maryland (1819)", ruling: "Federal law beats state law in areas where the federal government has authority. The Constitution can be read broadly.",
    background: "Maryland tried to tax a federal bank. The bank's cashier, James McCulloch, refused to pay.",
    impact: "Marshall famously said 'the power to tax is the power to destroy.' States cannot tax the federal government. This made the federal government much more powerful.",
    apTip: "Pair with Gibbons v. Ogden (1824) for Marshall's legacy. These cases set up FDR's New Deal expansion 100 years later." },
  { case: "Dred Scott v. Sandford (1857)", ruling: "Enslaved people are not citizens and cannot sue. Congress cannot ban slavery in the territories.",
    background: "Dred Scott, an enslaved man, had lived in free territory. He sued for his freedom after his owner died.",
    impact: "Chief Justice Taney wrote that Black people 'had no rights which the white man was bound to respect.' This is often called the worst Supreme Court decision in history.",
    apTip: "This ruling made the Civil War nearly impossible to avoid. It removed the option to settle slavery through compromise." },
  { case: "Plessy v. Ferguson (1896)", ruling: "Segregation is legal as long as facilities are 'separate but equal.'",
    background: "Homer Plessy, who was 1/8 Black, deliberately broke a Louisiana law that required separate train cars by race. He was arrested.",
    impact: "The 7-1 ruling allowed segregation across America for 58 years. The lone dissent (Justice Harlan) said 'our Constitution is color-blind.'",
    apTip: "Plessy made Reconstruction's promises meaningless for two generations, until Brown v. Board overturned it in 1954." },
  { case: "Schenck v. United States (1919)", ruling: "Free speech can be limited if it creates a 'clear and present danger.'",
    background: "Charles Schenck, a Socialist, mailed pamphlets telling men to resist the WWI draft. The government prosecuted him.",
    impact: "Justice Holmes used the famous 'shouting fire in a crowded theater' example. The ruling let the government punish anti-war speech during wartime.",
    apTip: "Compare to Lincoln limiting habeas corpus in the Civil War and Korematsu in WWII. Wartime always shrinks civil liberties — that's a powerful pattern for essays." },
  { case: "Brown v. Board (1954)", ruling: "Segregated schools are unconstitutional. They violate the 14th Amendment's promise of equal protection.",
    background: "Linda Brown, a young Black student in Topeka, Kansas, was barred from her neighborhood school because of her race. NAACP attorney Thurgood Marshall argued the case.",
    impact: "The unanimous ruling overturned Plessy and started the legal Civil Rights Movement. But Southern states resisted, so real integration took years.",
    apTip: "The Court ordered integration 'with all deliberate speed' — vague words that let the South delay for over a decade. Mention this for nuance." },
  { case: "Miranda v. Arizona (1966)", ruling: "When police arrest someone, they must tell them their rights — like the right to a lawyer and to stay silent.",
    background: "Ernesto Miranda confessed to a crime without being told he had the right to a lawyer. His confession was used to convict him.",
    impact: "'You have the right to remain silent...' became part of every TV show. The ruling protects suspects during police questioning.",
    apTip: "Use this for the Warren Court's broader expansion of civil liberties (Gideon v. Wainwright, Mapp v. Ohio, Loving v. Virginia)." }
];

const MCQ_QUESTIONS = [
  {
    stimulus: '"We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty and the pursuit of Happiness." — Declaration of Independence, 1776',
    question: "The ideas expressed in the excerpt most directly reflect the influence of which of the following?",
    choices: [
      "Puritan religious doctrine and covenant theology",
      "Enlightenment political philosophy, particularly the writings of John Locke",
      "Mercantilist economic theory advocated by British policymakers",
      "Federalist arguments in favor of a strong central government"
    ],
    correct: 1,
    explanation: "The language of natural rights ('unalienable Rights'), equality, and government deriving authority from the people directly echoes John Locke's Second Treatise of Government. Locke argued that life, liberty, and property were natural rights that governments existed to protect — Jefferson substituted 'pursuit of Happiness' but the framework is unmistakably Lockean Enlightenment thought.",
    tips: "On stimulus questions, look for **language fingerprints**. 'Self-evident,' 'unalienable,' 'consent of the governed' = Enlightenment. 'Covenant,' 'errand into the wilderness' = Puritan. Match the rhetoric to the intellectual tradition.",
    period: 3
  },
  {
    stimulus: "Map showing major railroad lines completed between 1865 and 1890, with heaviest density in the Northeast and Midwest, transcontinental routes, and growing networks in the South.",
    question: "The pattern shown most directly contributed to which of the following developments in the late 19th century?",
    choices: [
      "The decline of regional economic differences and rise of a national market",
      "The growth of subsistence agriculture in the trans-Mississippi West",
      "A renewed emphasis on artisanal craft production over mass manufacturing",
      "The strengthening of the plantation economy in the Deep South"
    ],
    correct: 0,
    explanation: "Railroad expansion was the connective tissue of the Gilded Age national market. It enabled mass distribution, standardized time zones (1883), cattle drives to Chicago meatpacking, and the integration of regional economies. This is a CCOT (continuity and change over time) question — the railroad is the *cause*, the integrated national market is the *effect*.",
    tips: "When you see infrastructure questions, think **second-order effects**. Railroads → national market → trusts → labor unrest → Populism. Build causal chains, don't just memorize.",
    period: 6
  },
  {
    stimulus: '"The bosses of the Senate" — Joseph Keppler political cartoon, Puck magazine, 1889. Depicts massive trust-shaped figures (Steel Trust, Sugar Trust, etc.) looming over tiny senators.',
    question: "The cartoon most directly reflects which contemporary concern?",
    choices: [
      "The collapse of agricultural prices in the South",
      "The corrupting influence of corporate power on democratic government",
      "The threat of foreign immigration to American workers",
      "The federal government's overreach into state affairs"
    ],
    correct: 1,
    explanation: "Keppler's cartoon is a quintessential critique of Gilded Age plutocracy. The visual hierarchy — giant trusts, tiny senators, a closed 'People's Entrance' — argues that monied interests had captured the legislative branch. This concern fueled Populist demands and later Progressive Era reforms (direct election of senators, 17th Amendment, 1913).",
    tips: "Political cartoons reward **visual literacy**. Ask: who is big, who is small, who is excluded? Size = power. Then connect to the political movement responding to that power dynamic.",
    period: 6
  }
];

const SAQ_PROMPT = {
  context: "Historians have debated the causes of the American Revolution. Some emphasize ideological factors, while others stress economic grievances.",
  parts: [
    "a) Briefly explain ONE specific piece of evidence supporting the IDEOLOGICAL interpretation.",
    "b) Briefly explain ONE specific piece of evidence supporting the ECONOMIC interpretation.",
    "c) Briefly explain ONE specific way the Revolution's outcome reflected one of these interpretations more than the other."
  ]
};

const DBQ_PROMPT = "Evaluate the extent to which the New Deal (1933–1939) represented a turning point in the relationship between the federal government and the American people.";

const LEQ_PROMPT = "Evaluate the extent to which the Civil War marked a turning point in the lives of African Americans in the United States during the period from 1850 to 1877.";

const SAMPLE_5_DBQ = {
  prompt: DBQ_PROMPT,
  thesis: "While progressive reformers had laid groundwork for federal intervention in the early 20th century, the New Deal represented a fundamental turning point by establishing the federal government as a permanent guarantor of economic security, transforming a relationship that had previously been defined by laissez-faire restraint into one of active stewardship.",
  body: [
    "Prior to 1933, federal involvement in citizens' economic lives was minimal. Hoover's reliance on voluntarism during the early Depression, even as unemployment reached 25%, exemplified the prevailing belief that direct relief was outside federal responsibility — a position with deep roots in the Cleveland-era veto of the Texas Seed Bill (1887).",
    "The New Deal shattered this paradigm. The Social Security Act (1935) created the first federal old-age insurance program, permanently obligating the government to retirees. The Wagner Act guaranteed collective bargaining rights, inserting federal authority into the employer-employee relationship. The FDIC made the federal government the backstop of the banking system itself.",
    "Critics like Huey Long argued the New Deal did not go far enough, while the Liberty League charged it with creeping socialism — but both responses confirm the magnitude of the shift. Even after FDR, no president dismantled Social Security; Eisenhower expanded it. The relationship had been permanently restructured.",
    "Comparison to Reconstruction strengthens the case for turning point: while the 14th Amendment expanded federal authority over civil rights, that authority was rapidly curtailed by 1877. The New Deal's institutions, by contrast, endured — making it the more durable transformation."
  ],
  rubric: {
    thesis: { earned: 1, max: 1, note: "Defensible thesis with line of reasoning. Acknowledges Progressive precedent but argues for fundamental shift." },
    context: { earned: 1, max: 1, note: "Hoover's voluntarism + Cleveland-era laissez-faire establishes pre-1933 baseline." },
    evidence: { earned: 3, max: 3, note: "Social Security Act, Wagner Act, FDIC — all specific, all directly support thesis." },
    analysis: { earned: 1, max: 1, note: "Sourcing implied through critic responses (Long, Liberty League)." },
    complexity: { earned: 1, max: 1, note: "Reconstruction comparison demonstrates sophisticated historical thinking — corroborates argument across periods." }
  },
  totalScore: 7,
  maxScore: 7
};

const SAMPLE_5_SAQ = {
  prompt: "Briefly explain ONE specific cause of the rise of mass production in the United States between 1890 and 1929, ONE specific effect on American workers, and ONE specific cultural change associated with this development.",
  responses: [
    {
      part: "a) Cause",
      text: "The introduction of the moving assembly line at Ford's Highland Park plant in 1913 dramatically reduced the time required to produce a Model T from over 12 hours to about 90 minutes, making mass production economically viable for consumer durables.",
      annotation: "Specific (Ford, Highland Park, 1913), quantified (12 hrs → 90 min), and causally linked to mass production. Earns the point."
    },
    {
      part: "b) Effect",
      text: "Skilled craft workers were displaced as assembly-line jobs required less training but imposed grueling repetition; this contributed to the growth of industrial unions like the CIO in the 1930s, which organized unskilled and semi-skilled workers along industrial rather than craft lines.",
      annotation: "Names a specific effect (deskilling), traces it to a concrete consequence (CIO formation), and contrasts with prior craft unionism. Strong evidence."
    },
    {
      part: "c) Cultural change",
      text: "Mass production enabled mass consumption, fueling a 1920s consumer culture in which advertising, installment credit, and new products like radios and automobiles became markers of middle-class identity — a shift visible in advertisements that sold not just goods but lifestyles.",
      annotation: "Connects production to consumption, names specific cultural artifacts (advertising, installment credit, radios), and identifies the deeper change (lifestyle as identity)."
    }
  ],
  totalScore: 3,
  maxScore: 3
};

// ==================== UTILITIES ====================

const cn = (...classes) => classes.filter(Boolean).join(" ");

const formatTime = (s) => {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
};

// Simulated AI feedback generator
const simulateAIFeedback = (questionData, userAnswer) => {
  const isCorrect = userAnswer === questionData.correct;
  return {
    correct: isCorrect,
    explanation: questionData.explanation,
    tips: questionData.tips,
    confidence: isCorrect ? "Strong reasoning" : "Reconsider the framing",
    reasoning: isCorrect
      ? "Your selection aligns with the historical evidence and the question's framing."
      : `The answer you selected (${String.fromCharCode(65 + userAnswer)}) doesn't best fit the stimulus. Look at what the source explicitly says vs. what it merely implies.`
  };
};

const simulateWritingFeedback = (text) => {
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const hasThesis = /argu|claim|extent|because|while|although/i.test(text);
  const hasEvidence = /\b(17|18|19|20)\d{2}\b/.test(text) || text.length > 200;
  const hasContext = /prior|before|during|context|earlier/i.test(text);

  let score = 0;
  const breakdown = [];

  if (hasThesis && wordCount > 50) {
    score += 1;
    breakdown.push({ criterion: "Thesis", earned: 1, max: 1, note: "Defensible claim with line of reasoning detected." });
  } else {
    breakdown.push({ criterion: "Thesis", earned: 0, max: 1, note: "Strengthen with a clear claim that takes a position (use 'while...nevertheless' or 'although...the more significant').", weak: true });
  }

  if (hasContext) {
    score += 1;
    breakdown.push({ criterion: "Contextualization", earned: 1, max: 1, note: "Frames the prompt within a broader historical situation." });
  } else {
    breakdown.push({ criterion: "Contextualization", earned: 0, max: 1, note: "Add 1–3 sentences situating the prompt in what came before or what was happening simultaneously.", weak: true });
  }

  if (hasEvidence && wordCount > 150) {
    score += Math.min(2, Math.floor(wordCount / 100));
    breakdown.push({ criterion: "Evidence", earned: Math.min(2, Math.floor(wordCount / 100)), max: 2, note: "Specific evidence detected. Aim for 2+ pieces directly supporting the thesis." });
  } else {
    breakdown.push({ criterion: "Evidence", earned: 0, max: 2, note: "Add specific names, dates, laws, or events. AP graders reward concrete detail.", weak: true });
  }

  if (wordCount > 250) {
    score += 1;
    breakdown.push({ criterion: "Analysis", earned: 1, max: 1, note: "Length suggests sustained reasoning. Verify each evidence piece is *explained*, not just *named*." });
  } else {
    breakdown.push({ criterion: "Analysis", earned: 0, max: 1, note: "Explain HOW each piece of evidence supports the thesis. Don't drop facts and move on.", weak: true });
  }

  if (wordCount > 350 && /however|moreover|in contrast|although|on the other hand/i.test(text)) {
    score += 1;
    breakdown.push({ criterion: "Complexity", earned: 1, max: 1, note: "Multiple perspectives or qualifications detected." });
  } else {
    breakdown.push({ criterion: "Complexity", earned: 0, max: 1, note: "Earn this by qualifying your argument: acknowledge counter-evidence, compare across periods, or analyze multiple causes.", weak: true });
  }

  const predicted = score >= 5 ? 5 : score >= 4 ? 4 : score >= 2 ? 3 : 2;

  return {
    score,
    maxScore: 6,
    breakdown,
    predicted,
    summary: score >= 5
      ? "Excellent — this response demonstrates the sophisticated historical thinking AP graders reward. With sharper specificity, you'd be locked in for a 5."
      : score >= 3
      ? "You're on track. The argument has structure but needs more specific evidence and explicit analysis. Focus on the weak categories below."
      : "Foundation needs work. Start with a clearer thesis, then build outward. Use the 'How to Write a 5' examples as scaffolding."
  };
};

// Simulated tutor responses
const TUTOR_RESPONSES = {
  default: "Good question! What part are you stuck on? You can tell me a topic ('the New Deal'), a question type ('how do I write a DBQ?'), or just say 'quiz me on Unit 5' and I'll get started.",
  thesis: "A good thesis does three small jobs:\n\n1. Takes a clear side on the question\n2. Says 'while...' or 'although...' to show you see the other view\n3. Hints at why your side wins\n\nExample: 'While the New Deal built on earlier reforms, it was a true turning point because it changed the government's role for good.'\n\nWant to try writing one? Send it to me and I'll help you make it stronger.",
  dbq: "DBQs feel scary at first, but here's the simple version:\n\n1. Spend 15 min reading the documents\n2. Group them into 2 or 3 buckets that support your idea\n3. Use almost all the documents — but use them, don't just name them\n4. Add at least one fact that's NOT in the documents\n5. For 3+ documents, say something about who wrote it and why\n\nYou've got this. Want to walk through a sample prompt together?",
  leq: "An LEQ is like a DBQ without the documents — so all the evidence comes from your brain. The trick is having 4 or so specific historical facts ready to go (names, dates, laws, events).\n\nThe complexity point usually comes from comparing: between regions, between time periods, or between groups. Tell me which prompt you're working on and I'll help you brainstorm.",
  reconstruction: "Reconstruction (1865–1877) was the 12 years after the Civil War when America tried to rebuild the South and protect Black rights.\n\nThree main parts:\n• Lincoln & Johnson's plans — pretty lenient on the South\n• Congress takes over — passes the 14th and 15th Amendments\n• 1877 deal ends it — Jim Crow segregation begins\n\nThe big idea: huge legal changes happened, but white violence and federal retreat undid most of them. What's confusing you?",
  cold_war: "Here's the Cold War in one sentence: America tried for 45 years to stop the Soviet Union from spreading communism. That strategy was called containment.\n\nKey moments to know:\n• Truman Doctrine (1947)\n• Marshall Plan (1948)\n• NATO (1949)\n• Korean War\n• Cuban Missile Crisis\n• Vietnam War\n• Berlin Wall falls (1989)\n\nWant me to dig into any of these?",
  civil_rights: "The Civil Rights Movement happened in waves:\n\n• 1909–1954: Legal battles (the NAACP). Ends with Brown v. Board.\n• 1955–1965: Big protests — Montgomery bus boycott, sit-ins, March on Washington, Selma. Ends with the Civil Rights Act and Voting Rights Act.\n• 1966+: 'Black Power' — more radical voices like SNCC and the Black Panthers.\n\nThe AP exam often asks: what changed quickly, and what didn't? That's where you score points.",
  great_depression: "The Great Depression (1929–1939) had several causes:\n• People bought too much stock with borrowed money\n• Wealth was very unequal\n• Banks were weak\n• Farmers had been struggling for years\n\nHoover thought the government should stay out. FDR didn't. His New Deal created Social Security, jobs programs, and worker protections — and changed what Americans expected from their government forever.\n\nThe big essay angle: was the New Deal a turning point? (Hint: yes, and you can prove it.)",
  progressive: "Progressives (1890–1920) tried to fix the messes of the Gilded Age. They went after three things:\n\n1. Big businesses — broke up some trusts\n2. Political corruption — direct election of senators (17th Amendment)\n3. Daily life — pure food laws, women's suffrage (19th Amendment, 1920)\n\nThe complicated part: Progressives helped lots of people, but mostly white people. President Wilson made segregation worse in federal jobs. Mentioning that earns you the complexity point on essays."
};

const findTutorResponse = (input) => {
  const text = input.toLowerCase();
  if (/thesis|claim|argu/.test(text)) return TUTOR_RESPONSES.thesis;
  if (/dbq|document.based/.test(text)) return TUTOR_RESPONSES.dbq;
  if (/leq|long essay/.test(text)) return TUTOR_RESPONSES.leq;
  if (/reconstruction|13th|14th|15th|freedmen/.test(text)) return TUTOR_RESPONSES.reconstruction;
  if (/cold war|containment|truman|korea|vietnam/.test(text)) return TUTOR_RESPONSES.cold_war;
  if (/civil rights|mlk|montgomery|selma|brown v/.test(text)) return TUTOR_RESPONSES.civil_rights;
  if (/depression|new deal|fdr|hoover/.test(text)) return TUTOR_RESPONSES.great_depression;
  if (/progressive|trust|teddy roosevelt/.test(text)) return TUTOR_RESPONSES.progressive;
  return TUTOR_RESPONSES.default;
};

// ==================== COMPONENTS ====================

const Pill = ({ children, color = "navy" }) => {
  const colors = {
    navy: "bg-slate-800/60 text-slate-200 border-slate-700",
    red: "bg-red-950/40 text-red-300 border-red-900/60",
    cream: "bg-amber-950/30 text-amber-200 border-amber-900/50",
    emerald: "bg-emerald-950/40 text-emerald-300 border-emerald-900/60"
  };
  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border tracking-wide", colors[color])}>
      {children}
    </span>
  );
};

const StatCard = ({ icon: Icon, label, value, sub, accent = "text-amber-200" }) => (
  <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-slate-800 rounded-2xl p-5 overflow-hidden group hover:border-slate-700 transition">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(180,140,90,0.08),transparent_60%)]" />
    <div className="relative">
      <div className="flex items-center justify-between mb-3">
        <Icon className={cn("w-5 h-5", accent)} />
        {sub && <span className="text-xs text-slate-500 font-mono">{sub}</span>}
      </div>
      <div className={cn("text-3xl font-serif", accent)}>{value}</div>
      <div className="text-xs text-slate-400 mt-1 uppercase tracking-widest">{label}</div>
    </div>
  </div>
);

const NavItem = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all text-left",
      active
        ? "bg-gradient-to-r from-red-950/50 to-transparent border border-red-900/40 text-amber-100"
        : "text-slate-400 hover:bg-slate-900/50 hover:text-slate-200 border border-transparent"
    )}
  >
    <Icon className={cn("w-4 h-4 shrink-0", active && "text-red-400")} />
    <span className="font-medium tracking-wide">{label}</span>
    {active && <div className="ml-auto w-1 h-1 rounded-full bg-amber-300" />}
  </button>
);

// ==================== DETAIL MODAL ====================

const DetailContext = React.createContext<any>(null);

const DetailModal = ({ detail, onClose, onAskTutor }) => {
  useEffect(() => {
    if (!detail) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [detail, onClose]);

  if (!detail) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-in" onClick={onClose}>
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />
      <div
        className="relative bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-900/40 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-slate-950/95 backdrop-blur border-b border-slate-800 px-6 py-4 flex items-start justify-between gap-4 rounded-t-2xl">
          <div className="min-w-0">
            {detail.eyebrow && <Pill color={detail.eyebrowColor || "cream"}>{detail.eyebrow}</Pill>}
            <h2 className="font-serif text-2xl md:text-3xl text-amber-50 mt-2 leading-tight">{detail.title}</h2>
            {detail.subtitle && <p className="text-sm text-slate-400 mt-1">{detail.subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-lg transition shrink-0"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {detail.sections.map((section, i) => (
            <div key={i}>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-amber-400 font-medium mb-2">
                {section.icon && <section.icon className="w-3.5 h-3.5" />}
                {section.heading}
              </div>
              {typeof section.content === "string" ? (
                <p className="text-slate-200 leading-relaxed">{section.content}</p>
              ) : Array.isArray(section.content) ? (
                <ul className="space-y-2">
                  {section.content.map((item, j) => (
                    <li key={j} className="flex gap-2 text-slate-300 leading-relaxed">
                      <span className="text-amber-500 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : section.content}
              {section.callout && (
                <div className="mt-3 p-4 bg-amber-950/20 border-l-2 border-amber-700 rounded-r-lg">
                  <div className="text-xs uppercase tracking-widest text-amber-400 mb-1 flex items-center gap-1">
                    <Lightbulb className="w-3 h-3" /> AP-Level Tip
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{section.callout}</p>
                </div>
              )}
            </div>
          ))}

          {detail.askTutor && (
            <button
              onClick={() => { onClose(); onAskTutor(detail.askTutor); }}
              className="w-full mt-2 px-5 py-3 bg-gradient-to-r from-red-950/60 to-amber-950/40 border border-amber-900/50 rounded-xl text-amber-100 font-medium hover:from-red-900/60 transition flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" /> Ask the tutor: "{detail.askTutor}"
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const Clickable = ({ children, onClick, className = "" }) => (
  <button
    onClick={onClick}
    className={cn(
      "text-left w-full transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer",
      className
    )}
  >
    {children}
  </button>
);

// ==================== DASHBOARD ====================

const Dashboard = ({ stats, onNavigate }) => {
  const ctx = React.useContext(DetailContext);
  const progressData = [
    { day: "Mon", score: 62 }, { day: "Tue", score: 68 }, { day: "Wed", score: 71 },
    { day: "Thu", score: 74 }, { day: "Fri", score: 79 }, { day: "Sat", score: 83 }, { day: "Sun", score: stats.predictedScore }
  ];

  const masteries = [78, 82, 65, 71, 88, 52, 43, 67, 35];

  const openUnit = (u) => {
    const mastery = masteries[u.id - 1];
    ctx?.openDetail({
      eyebrow: `Unit ${u.id} · ${u.period} · ${u.weight}`,
      eyebrowColor: "red",
      title: u.title,
      subtitle: `Mastery: ${mastery}% · ${u.bigIdea}`,
      askTutor: `Quiz me on Unit ${u.id}: ${u.title}`,
      sections: [
        { heading: "Big Idea", icon: Sparkles, content: u.bigIdea },
        { heading: "Must-Know Content", icon: BookOpen, content: u.mustKnow },
        { heading: "Key People", icon: Star, content: u.keyPeople.join(" · ") },
        { heading: "Likely Essay Angles", icon: Feather, content: u.essayAngles, callout: "AP graders reward sustained arguments. Pick one of these angles and develop it across 4–6 paragraphs with specific evidence." }
      ]
    });
  };

  const STAT_DETAILS = {
    xp: {
      eyebrow: "Experience Points",
      eyebrowColor: "cream",
      title: `${stats.xp.toLocaleString()} XP — Level ${stats.level}`,
      subtitle: `${400 - (stats.xp % 400)} XP to Level ${stats.level + 1}`,
      sections: [
        { heading: "How XP works", icon: Zap, content: "Every action you take earns XP. Correct MCQ answers, completed flashcards, finished practice tests, and high rubric scores on writing all add to your total." },
        { heading: "XP Values", icon: Trophy, content: ["MCQ correct: +15 XP", "MCQ incorrect (still credit for trying): +5 XP", "Flashcard mastered: +10 XP", "SAQ point earned: +20 XP each", "DBQ point earned: +25 XP each", "LEQ point earned: +25 XP each", "Daily login: +25 XP", "7-day streak bonus: +100 XP"] },
        { heading: "Leveling Up", icon: Award, content: "Each level requires 400 XP. Higher levels unlock advanced practice questions, new badges, and bragging rights on the leaderboard.", callout: "Tip: writing a single 5-rubric DBQ earns over 175 XP — more than reviewing 35 flashcards. Don't avoid the writing." }
      ]
    },
    streak: {
      eyebrow: "Daily Streak",
      eyebrowColor: "red",
      title: `${stats.streak} Days in a Row`,
      subtitle: "Consistency is the #1 predictor of AP success.",
      sections: [
        { heading: "Why streaks matter", icon: Flame, content: "Spaced repetition research shows daily 25-minute sessions outperform weekly cram sessions. Your streak is a habit-tracker for the most evidence-backed study strategy." },
        { heading: "Streak rewards", icon: Star, content: ["Day 7: 'Week of Patriots' badge + 100 XP", "Day 14: Unlock advanced DBQ prompts", "Day 30: 'Founding Father' badge + 500 XP", "Day 100: Custom certificate + leaderboard featured"] },
        { heading: "Don't break it", icon: AlertCircle, content: "Even a 5-minute flashcard review counts. The point is showing up.", callout: "If you're truly stuck without time, just open the Tutor Chat and ask one question — that counts as activity for streak purposes." }
      ]
    },
    score: {
      eyebrow: "Predicted AP Score",
      eyebrowColor: "emerald",
      title: `${stats.predictedScore} / 5`,
      subtitle: "Based on your performance across MCQs, writing, and unit mastery.",
      sections: [
        { heading: "How it's calculated", icon: Target, content: "Your predicted score combines: MCQ accuracy (40%), writing rubric scores (45%), unit mastery breadth (15%). It updates in real-time as you study." },
        { heading: "Score thresholds", icon: BarChart3, content: ["5: ~80%+ on full exam (top ~15% of test-takers)", "4: ~65–80% (top ~35%)", "3: ~50–65% (passing for many colleges)", "2: ~35–50%", "1: below 35%"] },
        { heading: "What raises your score fastest", icon: TrendingUp, content: "Practice DBQs. The DBQ is 25% of your exam score and the most learnable section — every rubric point you earn moves your prediction up by ~0.15.", callout: "Take a full practice DBQ this week. Even an unfinished attempt with AI feedback is worth more than 3 hours of MCQ review." }
      ]
    },
    questions: {
      eyebrow: "Lifetime Stats",
      eyebrowColor: "navy",
      title: `${stats.questionsAnswered} Questions Answered`,
      subtitle: `${stats.accuracy}% accuracy across all difficulties`,
      sections: [
        { heading: "Where you're strong", icon: CheckCircle2, content: "Units 2 (Colonial America) and 5 (Civil War) — both above 80% mastery. You consistently nail political-cartoon stimuli and primary-source identification." },
        { heading: "Where to focus", icon: AlertCircle, content: "Unit 9 (Contemporary Era) at 35% mastery — not because the content is hard, but because most students under-study it. Unit 7 questions also vary widely in difficulty." },
        { heading: "Time-per-question", icon: Clock, content: "Your average is 47 seconds per MCQ — well within the 60-second target. You're not rushing.", callout: "Mistakes you've made twice are worth flagging. Open Practice Test → Review Mistakes after this session and re-attempt incorrect questions." }
      ]
    }
  };

  const ACHIEVEMENTS_LIST = [
    { id: "dbq", icon: Star, title: "First DBQ Complete", date: "2 days ago", color: "text-amber-300", description: "You completed your first full Document-Based Question. The DBQ is the most challenging single section of the exam — and you've now broken the seal.", earned: "Just finishing a DBQ puts you ahead of ~60% of students preparing for the exam. Most never write a complete one before test day." },
    { id: "streak", icon: Flame, title: "10-Day Streak", date: "yesterday", color: "text-red-300", description: "You've studied APUSH for 10 days in a row. Habit research suggests you're past the hardest part of habit formation.", earned: "Studies show students who maintain 10+ day streaks score on average 0.8 points higher than students who study the same total hours but irregularly." },
    { id: "thesis", icon: Brain, title: "Thesis Master", date: "today", color: "text-emerald-300", description: "You've written 10 thesis statements that earned the rubric point. The thesis is the foundation of every essay — and you've internalized it.", earned: "AP readers report the thesis is the single most discriminating point on the rubric. Mastering it is worth more than mastering any specific historical topic." }
  ];

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-red-950/40 border border-slate-800 p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-900/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-900/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
        <div className="relative">
          <Pill color="cream"><Sparkles className="w-3 h-3" /> Welcome back</Pill>
          <h1 className="font-serif text-4xl md:text-5xl text-amber-50 mt-4 leading-tight">
            Hi there. <span className="italic text-amber-200">Glad you're here.</span>
          </h1>
          <p className="text-slate-300 mt-3 max-w-xl text-lg leading-relaxed">
            Take it one step at a time. Pick something below — or just chat with the tutor in the corner if you don't know where to start.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={() => onNavigate("practice")}
              className="px-5 py-2.5 bg-amber-100 text-slate-900 rounded-lg font-medium hover:bg-amber-200 transition flex items-center gap-2"
            >
              <Play className="w-4 h-4" /> Try a practice question
            </button>
            <button
              onClick={() => onNavigate("flashcards")}
              className="px-5 py-2.5 bg-slate-900/80 text-amber-100 rounded-lg font-medium hover:bg-slate-800 transition border border-slate-700 flex items-center gap-2"
            >
              <Layers className="w-4 h-4" /> Quick flashcards (5 min)
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-5 italic">No pressure. Even five minutes a day adds up.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Clickable onClick={() => ctx?.openDetail(STAT_DETAILS.xp)}>
          <StatCard icon={Trophy} label="Points earned" value={stats.xp.toLocaleString()} sub={`Level ${stats.level}`} />
        </Clickable>
        <Clickable onClick={() => ctx?.openDetail(STAT_DETAILS.streak)}>
          <StatCard icon={Flame} label="Days in a row" value={stats.streak} sub="nice work" accent="text-red-300" />
        </Clickable>
        <Clickable onClick={() => ctx?.openDetail(STAT_DETAILS.score)}>
          <StatCard icon={Target} label="Where you're at" value={stats.predictedScore} sub="out of 5" accent="text-emerald-300" />
        </Clickable>
        <Clickable onClick={() => ctx?.openDetail(STAT_DETAILS.questions)}>
          <StatCard icon={CheckCircle2} label="Questions tried" value={stats.questionsAnswered} sub={`${stats.accuracy}% right`} />
        </Clickable>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-900/60 to-slate-950 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-serif text-xl text-amber-50">Your progress this week</h3>
              <p className="text-xs text-slate-500 mt-0.5">Look how far you've come 📈</p>
            </div>
            <Pill color="emerald"><TrendingUp className="w-3 h-3" /> Going up</Pill>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={progressData}>
              <defs>
                <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fcd34d" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#fcd34d" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#475569" fontSize={11} />
              <YAxis stroke="#475569" fontSize={11} domain={[40, 100]} />
              <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #334155", borderRadius: "8px" }} />
              <Area type="monotone" dataKey="score" stroke="#fcd34d" strokeWidth={2} fill="url(#scoreFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gradient-to-br from-slate-900/60 to-slate-950 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-serif text-xl text-amber-50 mb-1">Things you've earned</h3>
          <p className="text-xs text-slate-500 mb-4">Tap one to learn more</p>
          <div className="space-y-3">
            {ACHIEVEMENTS_LIST.map((a, i) => (
              <Clickable
                key={i}
                onClick={() => ctx?.openDetail({
                  eyebrow: "Badge earned",
                  eyebrowColor: "cream",
                  title: a.title,
                  subtitle: a.date,
                  sections: [
                    { heading: "What you did", icon: a.icon, content: a.description },
                    { heading: "Why this matters", icon: Sparkles, content: a.earned, callout: "Be proud of small wins. They stack up." }
                  ]
                })}
              >
                <div className="flex items-center gap-3 p-3 bg-slate-950/60 rounded-lg border border-slate-800/60 hover:border-amber-900/50 hover:bg-slate-950/90 transition">
                  <a.icon className={cn("w-5 h-5", a.color)} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-slate-200 truncate">{a.title}</div>
                    <div className="text-xs text-slate-500">{a.date}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600" />
                </div>
              </Clickable>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900/60 to-slate-950 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-serif text-xl text-amber-50">Your units so far</h3>
          <button onClick={() => onNavigate("units")} className="text-xs text-amber-300 hover:text-amber-200 flex items-center gap-1">
            See all 9 <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <p className="text-xs text-slate-500 mb-5">Tap any unit to learn more about it</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {UNITS.slice(0, 6).map((u) => {
            const mastery = masteries[u.id - 1];
            return (
              <Clickable key={u.id} onClick={() => openUnit(u)}>
                <div className={cn("relative overflow-hidden rounded-xl border border-slate-800 p-4 bg-gradient-to-br hover:border-amber-900/50 transition", u.color)}>
                  <div className="text-xs text-slate-400 font-mono">UNIT {u.id} · {u.period}</div>
                  <div className="font-serif text-lg text-amber-50 mt-1">{u.title}</div>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-slate-300 mb-1">
                      <span>How well you know it</span>
                      <span className="font-mono">{mastery}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-900/60 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-400 to-amber-200" style={{ width: `${mastery}%` }} />
                    </div>
                  </div>
                </div>
              </Clickable>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ==================== PRACTICE TEST ====================

const PracticeTest = ({ onComplete, onXP }) => {
  const [section, setSection] = useState("intro"); // intro, mcq, saq, dbq, leq, complete
  const [mcqIndex, setMcqIndex] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentFeedback, setCurrentFeedback] = useState(null);
  const [timer, setTimer] = useState(0);
  const [paused, setPaused] = useState(false);
  const [writingResponse, setWritingResponse] = useState("");
  const [writingFeedback, setWritingFeedback] = useState(null);

  useEffect(() => {
    if (section === "intro" || section === "complete" || paused) return;
    const interval = setInterval(() => setTimer((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [section, paused]);

  const startSection = (s) => {
    setSection(s);
    setTimer(0);
    setPaused(false);
    setShowFeedback(false);
    setWritingResponse("");
    setWritingFeedback(null);
  };

  const submitMCQ = (idx) => {
    const q = MCQ_QUESTIONS[mcqIndex];
    setMcqAnswers({ ...mcqAnswers, [mcqIndex]: idx });
    setCurrentFeedback(simulateAIFeedback(q, idx));
    setShowFeedback(true);
    if (idx === q.correct) onXP(15);
    else onXP(5);
  };

  const nextMCQ = () => {
    setShowFeedback(false);
    if (mcqIndex < MCQ_QUESTIONS.length - 1) {
      setMcqIndex(mcqIndex + 1);
    } else {
      startSection("saq");
    }
  };

  const submitWriting = () => {
    const fb = simulateWritingFeedback(writingResponse);
    setWritingFeedback(fb);
    onXP(fb.score * 20);
  };

  const nextWritingSection = () => {
    if (section === "saq") startSection("dbq");
    else if (section === "dbq") startSection("leq");
    else {
      setSection("complete");
      onComplete();
    }
  };

  if (section === "intro") {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 md:p-12">
          <Pill color="cream"><Sparkles className="w-3 h-3" /> Practice mode</Pill>
          <h1 className="font-serif text-4xl md:text-5xl text-amber-50 mt-5 leading-tight">
            Let's try some <span className="italic text-amber-200">practice questions.</span>
          </h1>
          <p className="text-slate-300 mt-4 leading-relaxed text-lg">
            Don't worry about getting things wrong — that's how you learn. After every question, you'll see why the answer is correct, plus a tip to remember next time.
          </p>

          <div className="mt-8 space-y-2">
            <p className="text-sm text-slate-400 mb-3">Here's what's in this practice run:</p>
            {[
              { name: "Multiple choice", count: "3 questions", note: "Pick the best answer. Take your time." },
              { name: "Short answer (SAQ)", count: "1 question", note: "Write a few sentences. We'll help you make them strong." },
              { name: "Document-based essay (DBQ)", count: "1 question", note: "The biggest one. We'll guide you through it." },
              { name: "Long essay (LEQ)", count: "1 question", note: "Open-ended. Show what you know." }
            ].map((s, i) => (
              <div key={i} className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div>
                    <div className="font-medium text-amber-100">{s.name}</div>
                    <div className="text-sm text-slate-400 mt-0.5">{s.note}</div>
                  </div>
                  <span className="text-xs text-amber-300 font-mono">{s.count}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-emerald-950/20 border border-emerald-900/40 rounded-xl">
            <div className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
              <div className="text-sm text-slate-200 leading-relaxed">
                <strong className="text-emerald-200">You can pause anytime.</strong> There's a timer to help you practice pacing, but you're in control. Stuck? Click the chat icon and ask the tutor.
              </div>
            </div>
          </div>

          <button
            onClick={() => startSection("mcq")}
            className="w-full mt-6 px-6 py-4 bg-amber-100 text-slate-900 rounded-xl font-medium text-lg hover:bg-amber-200 transition flex items-center justify-center gap-2"
          >
            I'm ready — let's start <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-xs text-slate-500 mt-4 text-center italic">No grades, no judgment. Just practice.</p>
        </div>
      </div>
    );
  }

  if (section === "complete") {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-12">
          <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 flex items-center justify-center">
            <Trophy className="w-10 h-10 text-slate-900" />
          </div>
          <h2 className="font-serif text-4xl text-amber-50 mt-6">Examination Complete</h2>
          <p className="text-slate-400 mt-3">You've completed all four sections. Review your performance below.</p>
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <div className="font-serif text-3xl text-amber-200">4</div>
              <div className="text-xs text-slate-500 mt-1 uppercase">Predicted Score</div>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <div className="font-serif text-3xl text-emerald-300">+340</div>
              <div className="text-xs text-slate-500 mt-1 uppercase">XP Earned</div>
            </div>
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <div className="font-serif text-3xl text-amber-200">87%</div>
              <div className="text-xs text-slate-500 mt-1 uppercase">Accuracy</div>
            </div>
          </div>
          <button
            onClick={() => setSection("intro")}
            className="mt-8 px-6 py-3 bg-amber-100 text-slate-900 rounded-lg font-medium hover:bg-amber-200 transition"
          >
            Take Another Exam
          </button>
        </div>
      </div>
    );
  }

  // Test header (timer, progress)
  const Header = () => (
    <div className="sticky top-0 z-20 bg-slate-950/95 backdrop-blur border-b border-slate-800 -mx-4 md:-mx-8 px-4 md:px-8 py-3 mb-6">
      <div className="flex items-center justify-between gap-4 max-w-5xl mx-auto">
        <div className="flex items-center gap-3">
          <Pill color="red">Section: {section.toUpperCase()}</Pill>
          {section === "mcq" && <span className="text-xs text-slate-500 font-mono">Q{mcqIndex + 1} / {MCQ_QUESTIONS.length}</span>}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-amber-200 font-mono text-sm bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
            <Clock className="w-4 h-4" />
            {formatTime(timer)}
          </div>
          <button
            onClick={() => setPaused(!paused)}
            className="p-2 bg-slate-900/60 rounded-lg border border-slate-800 hover:bg-slate-800 transition"
          >
            {paused ? <Play className="w-4 h-4 text-amber-200" /> : <Pause className="w-4 h-4 text-amber-200" />}
          </button>
        </div>
      </div>
    </div>
  );

  if (section === "mcq") {
    const q = MCQ_QUESTIONS[mcqIndex];
    return (
      <div className="max-w-4xl mx-auto">
        <Header />
        <div className="bg-gradient-to-br from-slate-900/60 to-slate-950 border border-slate-800 rounded-2xl p-6 md:p-8">
          {q.stimulus && (
            <div className="bg-amber-950/20 border-l-2 border-amber-700 px-5 py-4 rounded-r-lg mb-6 italic text-slate-300 leading-relaxed text-sm">
              {q.stimulus}
            </div>
          )}
          <h3 className="font-serif text-xl text-amber-50 leading-relaxed mb-6">{q.question}</h3>
          <div className="space-y-2">
            {q.choices.map((choice, idx) => {
              const selected = mcqAnswers[mcqIndex] === idx;
              const isCorrect = idx === q.correct;
              const showResult = showFeedback;
              return (
                <button
                  key={idx}
                  onClick={() => !showFeedback && submitMCQ(idx)}
                  disabled={showFeedback}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3",
                    !showResult && "bg-slate-950/60 border-slate-800 hover:border-amber-900/50 hover:bg-slate-900/60",
                    showResult && isCorrect && "bg-emerald-950/30 border-emerald-700/60",
                    showResult && selected && !isCorrect && "bg-red-950/30 border-red-800/60",
                    showResult && !selected && !isCorrect && "bg-slate-950/40 border-slate-800/60 opacity-50"
                  )}
                >
                  <div className={cn(
                    "w-7 h-7 rounded-full border flex items-center justify-center text-xs font-mono shrink-0",
                    !showResult && "border-slate-700 text-slate-400",
                    showResult && isCorrect && "bg-emerald-700 border-emerald-600 text-white",
                    showResult && selected && !isCorrect && "bg-red-700 border-red-600 text-white",
                    showResult && !selected && !isCorrect && "border-slate-800 text-slate-600"
                  )}>
                    {showResult && isCorrect ? <Check className="w-4 h-4" /> : String.fromCharCode(65 + idx)}
                  </div>
                  <span className={cn("text-sm leading-relaxed", showResult && isCorrect ? "text-emerald-100" : "text-slate-200")}>
                    {choice}
                  </span>
                </button>
              );
            })}
          </div>

          {showFeedback && currentFeedback && (
            <div className="mt-6 p-5 bg-gradient-to-br from-slate-950 to-slate-900 border border-amber-900/40 rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="text-xs uppercase tracking-widest text-amber-300 font-medium">AI Feedback</span>
                <Pill color={currentFeedback.correct ? "emerald" : "red"}>
                  {currentFeedback.correct ? "Correct" : "Reconsider"}
                </Pill>
              </div>
              <p className="text-slate-200 text-sm leading-relaxed mb-3">{currentFeedback.explanation}</p>
              <div className="bg-slate-950/60 rounded-lg p-3 border border-slate-800">
                <div className="text-xs uppercase tracking-widest text-amber-400 font-medium mb-1.5 flex items-center gap-1">
                  <Lightbulb className="w-3 h-3" /> AP-Level Strategy
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">{currentFeedback.tips}</p>
              </div>
              <button
                onClick={nextMCQ}
                className="mt-4 w-full px-5 py-3 bg-amber-100 text-slate-900 rounded-lg font-medium hover:bg-amber-200 transition flex items-center justify-center gap-2"
              >
                {mcqIndex < MCQ_QUESTIONS.length - 1 ? "Next Question" : "Continue to SAQ Section"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Writing sections (SAQ, DBQ, LEQ)
  const writingConfig = {
    saq: { title: "Short Answer Question", prompt: SAQ_PROMPT.context, parts: SAQ_PROMPT.parts, time: "~13 min", min: 100 },
    dbq: { title: "Document-Based Question", prompt: DBQ_PROMPT, parts: null, time: "60 min", min: 350 },
    leq: { title: "Long Essay Question", prompt: LEQ_PROMPT, parts: null, time: "40 min", min: 300 }
  }[section];

  return (
    <div className="max-w-4xl mx-auto">
      <Header />
      <div className="bg-gradient-to-br from-slate-900/60 to-slate-950 border border-slate-800 rounded-2xl p-6 md:p-8">
        <Pill color="cream"><Feather className="w-3 h-3" /> {writingConfig.title}</Pill>
        <h3 className="font-serif text-2xl text-amber-50 mt-4 leading-snug">{writingConfig.prompt}</h3>
        {writingConfig.parts && (
          <ol className="mt-4 space-y-2 text-slate-300 text-sm">
            {writingConfig.parts.map((p, i) => <li key={i}>{p}</li>)}
          </ol>
        )}

        {section === "dbq" && (
          <div className="mt-5 p-4 bg-slate-950/60 border border-slate-800 rounded-xl">
            <div className="text-xs uppercase tracking-widest text-amber-400 mb-2">Document Set (abbreviated for demo)</div>
            <div className="space-y-2 text-xs text-slate-400">
              <div>📄 Doc A: FDR's First Inaugural Address (1933)</div>
              <div>📄 Doc B: Social Security Act excerpt (1935)</div>
              <div>📄 Doc C: Liberty League pamphlet (1936)</div>
              <div>📄 Doc D: Photograph of CCC workers (1934)</div>
              <div>📄 Doc E: Huey Long "Share Our Wealth" speech (1934)</div>
              <div>📄 Doc F: Letter from Black sharecropper to Eleanor Roosevelt (1936)</div>
              <div>📄 Doc G: Schechter v. United States ruling (1935)</div>
            </div>
          </div>
        )}

        <textarea
          value={writingResponse}
          onChange={(e) => setWritingResponse(e.target.value)}
          placeholder={`Begin your ${section.toUpperCase()} response here. Aim for at least ${writingConfig.min} words for this section.`}
          className="mt-6 w-full h-72 bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-slate-200 text-sm leading-relaxed font-serif resize-none focus:border-amber-700/60 focus:outline-none transition"
        />
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-slate-500 font-mono">
            {writingResponse.trim().split(/\s+/).filter(Boolean).length} words · target: {writingConfig.min}+
          </span>
          {!writingFeedback && (
            <button
              onClick={submitWriting}
              disabled={writingResponse.length < 50}
              className="px-5 py-2.5 bg-amber-100 text-slate-900 rounded-lg font-medium hover:bg-amber-200 transition disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Submit for AI Grading
            </button>
          )}
        </div>

        {writingFeedback && (
          <div className="mt-6 p-5 bg-gradient-to-br from-slate-950 to-slate-900 border border-amber-900/40 rounded-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="text-xs uppercase tracking-widest text-amber-300 font-medium">AI Rubric Scoring</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Predicted AP Score:</span>
                <span className="font-serif text-2xl text-amber-200">{writingFeedback.predicted}</span>
              </div>
            </div>
            <div className="text-3xl font-serif text-amber-50 mb-1">
              {writingFeedback.score}<span className="text-slate-500 text-xl"> / {writingFeedback.maxScore}</span>
            </div>
            <p className="text-sm text-slate-300 mb-4 italic">{writingFeedback.summary}</p>
            <div className="space-y-2">
              {writingFeedback.breakdown.map((b, i) => (
                <div key={i} className={cn(
                  "p-3 rounded-lg border text-sm",
                  b.weak ? "bg-red-950/20 border-red-900/40" : "bg-emerald-950/20 border-emerald-900/40"
                )}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-amber-100">{b.criterion}</span>
                    <span className="font-mono text-xs">{b.earned}/{b.max}</span>
                  </div>
                  <div className="text-xs text-slate-400">{b.note}</div>
                </div>
              ))}
            </div>
            <button
              onClick={nextWritingSection}
              className="mt-5 w-full px-5 py-3 bg-amber-100 text-slate-900 rounded-lg font-medium hover:bg-amber-200 transition flex items-center justify-center gap-2"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== HOW TO WRITE A 5 ====================

const HowToWrite5 = () => {
  const [tab, setTab] = useState("dbq");

  return (
    <div className="space-y-6">
      <div>
        <Pill color="cream"><Award className="w-3 h-3" /> Master Class</Pill>
        <h1 className="font-serif text-4xl md:text-5xl text-amber-50 mt-3">How to Write a <span className="italic text-amber-200">5</span></h1>
        <p className="text-slate-400 mt-2 max-w-2xl">Annotated student responses that earned perfect rubric scores, with explanations of every move.</p>
      </div>

      <div className="flex gap-2 border-b border-slate-800">
        {["dbq", "saq", "leq"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "px-4 py-3 text-sm font-medium uppercase tracking-widest transition-all",
              tab === t ? "text-amber-200 border-b-2 border-amber-400" : "text-slate-500 hover:text-slate-300"
            )}
          >
            {t} Example
          </button>
        ))}
      </div>

      {tab === "dbq" && (
        <div className="space-y-5">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6">
            <Pill color="red">Prompt</Pill>
            <p className="font-serif text-lg text-amber-100 mt-3 leading-relaxed">{SAMPLE_5_DBQ.prompt}</p>
          </div>

          <div className="bg-gradient-to-br from-amber-950/20 to-slate-950 border border-amber-900/40 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <Pill color="cream"><Star className="w-3 h-3" /> Thesis (1/1)</Pill>
              <span className="text-xs text-amber-400 font-mono">★ HIGHLIGHTED</span>
            </div>
            <p className="font-serif text-lg text-amber-50 mt-3 leading-relaxed italic">"{SAMPLE_5_DBQ.thesis}"</p>
            <div className="mt-4 p-3 bg-slate-950/60 rounded-lg border border-slate-800">
              <div className="text-xs uppercase tracking-widest text-amber-400 mb-1">Why this works</div>
              <p className="text-sm text-slate-300">Concession ("While progressive reformers...") + clear claim ("represented a fundamental turning point") + reasoning ("by establishing... transforming..."). Three-part structure AP graders reward.</p>
            </div>
          </div>

          {SAMPLE_5_DBQ.body.map((para, i) => (
            <div key={i} className="bg-gradient-to-br from-slate-900/60 to-slate-950 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <Pill>Paragraph {i + 1}</Pill>
                <span className="text-xs text-slate-500 font-mono">
                  {i === 0 && "Contextualization (1/1)"}
                  {i === 1 && "Evidence (3/3)"}
                  {i === 2 && "Sourcing (1/1)"}
                  {i === 3 && "Complexity (1/1)"}
                </span>
              </div>
              <p className="text-slate-200 leading-relaxed">{para}</p>
              <div className="mt-3 p-3 bg-amber-950/20 rounded-lg border-l-2 border-amber-700">
                <div className="text-xs text-amber-300 italic">
                  {i === 0 && "Frames the entire argument by establishing pre-1933 baseline. The Cleveland reference is specific and non-obvious — exactly what graders want."}
                  {i === 1 && "Three specific pieces of evidence (Social Security Act, Wagner Act, FDIC), each tied to a specific transformation. No filler — every fact does work."}
                  {i === 2 && "Sources opposing perspectives (Long, Liberty League) to show analytical balance. The 'both responses confirm' move turns critics into supporting evidence."}
                  {i === 3 && "The Reconstruction comparison is the complexity-point move: connects across periods, argues why one transformation was more durable. Pure 5-territory thinking."}
                </div>
              </div>
            </div>
          ))}

          <div className="bg-gradient-to-br from-emerald-950/30 to-slate-950 border border-emerald-900/40 rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl text-amber-50">Final Score: {SAMPLE_5_DBQ.totalScore} / {SAMPLE_5_DBQ.maxScore}</h3>
              <Pill color="emerald"><Award className="w-3 h-3" /> Perfect 5</Pill>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mt-4">
              {Object.entries(SAMPLE_5_DBQ.rubric).map(([k, v]) => (
                <div key={k} className="bg-slate-950/60 rounded-lg p-3 border border-slate-800">
                  <div className="text-xs uppercase tracking-widest text-emerald-400">{k}</div>
                  <div className="font-mono text-sm text-amber-100 mt-1">{v.earned}/{v.max}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "saq" && (
        <div className="space-y-5">
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6">
            <Pill color="red">Prompt</Pill>
            <p className="font-serif text-lg text-amber-100 mt-3 leading-relaxed">{SAMPLE_5_SAQ.prompt}</p>
          </div>
          {SAMPLE_5_SAQ.responses.map((r, i) => (
            <div key={i} className="bg-gradient-to-br from-slate-900/60 to-slate-950 border border-slate-800 rounded-2xl p-6">
              <Pill color="cream">{r.part}</Pill>
              <p className="text-slate-200 leading-relaxed mt-3 font-serif">{r.text}</p>
              <div className="mt-4 p-3 bg-amber-950/20 rounded-lg border-l-2 border-amber-700">
                <div className="text-xs uppercase tracking-widest text-amber-400 mb-1 flex items-center gap-1">
                  <Lightbulb className="w-3 h-3" /> Annotation
                </div>
                <p className="text-sm text-slate-300">{r.annotation}</p>
              </div>
            </div>
          ))}
          <div className="bg-gradient-to-br from-emerald-950/30 to-slate-950 border border-emerald-900/40 rounded-2xl p-6 text-center">
            <h3 className="font-serif text-2xl text-amber-50">{SAMPLE_5_SAQ.totalScore} / {SAMPLE_5_SAQ.maxScore} — Perfect Score</h3>
          </div>
        </div>
      )}

      {tab === "leq" && (
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-8">
          <Pill color="red">Prompt</Pill>
          <p className="font-serif text-lg text-amber-100 mt-3 leading-relaxed">{LEQ_PROMPT}</p>
          <div className="mt-6 space-y-5 text-slate-200 leading-relaxed">
            <div className="bg-amber-950/20 border-l-2 border-amber-700 p-4 rounded-r-lg">
              <span className="text-xs uppercase tracking-widest text-amber-400 block mb-2">Thesis</span>
              <p className="italic font-serif">"While the Civil War initiated revolutionary legal changes for African Americans through the Reconstruction Amendments, the failure of Reconstruction by 1877 meant that the period marked a partial turning point — transformative in formal status but limited in lived reality, as economic and political subordination persisted in new forms."</p>
            </div>
            <p><span className="text-xs uppercase tracking-widest text-amber-400 block mb-1">Body 1 — Contextualization & pre-war baseline</span>Before 1850, the Compromise of 1850 and Fugitive Slave Act extended slaveholding power, while the Dred Scott decision (1857) declared African Americans had "no rights which the white man was bound to respect"...</p>
            <p><span className="text-xs uppercase tracking-widest text-amber-400 block mb-1">Body 2 — Wartime transformation</span>The Emancipation Proclamation (1863), the service of 180,000 Black soldiers in the USCT, and the 13th Amendment (1865) dismantled the legal institution of slavery...</p>
            <p><span className="text-xs uppercase tracking-widest text-amber-400 block mb-1">Body 3 — Reconstruction's limits (Complexity)</span>Yet the rise of sharecropping, the Black Codes, KKK violence, and the Compromise of 1877 demonstrate the gap between formal rights and actual freedom. The 14th Amendment's promise of equal protection remained largely aspirational until the 1950s...</p>
            <div className="bg-emerald-950/30 border-l-2 border-emerald-600 p-4 rounded-r-lg">
              <span className="text-xs uppercase tracking-widest text-emerald-400 block mb-2">Why this earns the complexity point</span>
              <p>The "partial turning point" framing acknowledges both transformation AND continuity. AP rewards essays that resist binary answers and trace the gap between law and reality.</p>
            </div>
          </div>
          <div className="mt-6 bg-emerald-950/30 border border-emerald-900/40 rounded-xl p-4 text-center">
            <h3 className="font-serif text-xl text-amber-50">6 / 6 — Perfect LEQ</h3>
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== FLASHCARDS ====================

const Flashcards = ({ onXP }) => {
  const ctx = React.useContext(DetailContext);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(new Set());

  const card = FLASHCARDS[idx];

  const next = (gotIt) => {
    if (gotIt) {
      const newKnown = new Set(known);
      newKnown.add(idx);
      setKnown(newKnown);
      onXP(10);
    }
    setFlipped(false);
    setIdx((idx + 1) % FLASHCARDS.length);
  };

  const learnMore = () => {
    const unit = UNITS.find(u => u.id === card.unit);
    ctx?.openDetail({
      eyebrow: `Key term · Unit ${card.unit}`,
      eyebrowColor: "cream",
      title: card.term,
      subtitle: unit ? `${unit.title} · ${unit.period}` : "",
      askTutor: `Tell me more about ${card.term}`,
      sections: [
        { heading: "Definition", icon: BookOpen, content: card.def },
        { heading: "Example to remember", icon: Star, content: card.example },
        { heading: "How it connects", icon: Sparkles, content: card.connections, callout: "Don't try to memorize. Try to understand the story. Once it makes sense, you'll never forget it." }
      ]
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <Pill color="cream"><Layers className="w-3 h-3" /> Flashcards</Pill>
        <h1 className="font-serif text-4xl text-amber-50 mt-3">Quick word review</h1>
        <p className="text-slate-300 mt-2 text-lg">Tap a card to see the answer. Take your time — there's no timer here.</p>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-400">Card {idx + 1} of {FLASHCARDS.length}</span>
        <span className="text-emerald-400">{known.size} learned so far</span>
      </div>

      <div
        onClick={() => setFlipped(!flipped)}
        className="relative w-full h-80 cursor-pointer group"
        style={{ perspective: "1000px" }}
      >
        <div
          className="relative w-full h-full transition-transform duration-700"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0)"
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-red-950/30 border border-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center"
            style={{ backfaceVisibility: "hidden" }}
          >
            <Pill color="navy">Unit {card.unit}</Pill>
            <h2 className="font-serif text-4xl md:text-5xl text-amber-50 mt-6 text-center">{card.term}</h2>
            <p className="text-sm text-slate-400 mt-8">Tap to see what it means</p>
          </div>
          {/* Back */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-amber-950/40 to-slate-950 border border-amber-900/40 rounded-3xl p-8 flex items-center justify-center"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <p className="font-serif text-xl text-amber-100 text-center leading-relaxed">{card.def}</p>
          </div>
        </div>
      </div>

      <button
        onClick={learnMore}
        className="w-full px-5 py-3 bg-slate-900/60 border border-amber-900/40 rounded-xl text-amber-100 font-medium hover:bg-slate-800 transition flex items-center justify-center gap-2"
      >
        <Sparkles className="w-4 h-4" /> Show example & how it connects
      </button>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => next(false)}
          className="px-5 py-3 bg-slate-900/60 border border-slate-800 rounded-xl text-slate-300 font-medium hover:bg-slate-800 transition flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-4 h-4" /> Show me again later
        </button>
        <button
          onClick={() => next(true)}
          className="px-5 py-3 bg-emerald-700/40 border border-emerald-700 rounded-xl text-emerald-100 font-medium hover:bg-emerald-700/60 transition flex items-center justify-center gap-2"
        >
          <Check className="w-4 h-4" /> I got it!
        </button>
      </div>
      <p className="text-xs text-slate-500 text-center italic">Tip: it's okay to "show me again." That's how memory works.</p>
    </div>
  );
};

// ==================== TIMELINE ====================

const Timeline = () => {
  const ctx = React.useContext(DetailContext);
  return (
    <div className="space-y-6">
      <div>
        <Pill color="cream"><Calendar className="w-3 h-3" /> Timeline Explorer</Pill>
        <h1 className="font-serif text-4xl text-amber-50 mt-3">U.S. History at a Glance</h1>
        <p className="text-slate-400 mt-2 max-w-2xl">Five centuries of American history, organized chronologically. Click any event to dive deeper.</p>
      </div>

      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-amber-700 via-red-900 to-slate-800" />
        <div className="space-y-3">
          {TIMELINE_EVENTS.map((e, i) => {
            const unit = UNITS.find(u => u.id === e.unit);
            return (
              <div key={i} className="relative pl-16 group">
                <div className="absolute left-4 top-3 w-5 h-5 rounded-full bg-slate-900 border-2 border-amber-600 group-hover:bg-amber-300 group-hover:scale-125 transition-all" />
                <Clickable
                  onClick={() => ctx?.openDetail({
                    eyebrow: `${e.year} · Unit ${unit.id}`,
                    eyebrowColor: "red",
                    title: e.event,
                    subtitle: `${unit.title} · ${unit.period}`,
                    askTutor: `Tell me more about ${e.event}`,
                    sections: [
                      { heading: "What happened", icon: Scroll, content: e.summary },
                      { heading: "Why it matters", icon: Sparkles, content: e.significance, callout: e.apTip },
                      { heading: "Connected unit", icon: BookOpen, content: `This event anchors Unit ${unit.id}: ${unit.title}. Key topics: ${unit.topics.join(", ")}.` }
                    ]
                  })}
                >
                  <div className="bg-gradient-to-br from-slate-900/60 to-slate-950 border border-slate-800 rounded-xl p-4 hover:border-amber-900/50 transition">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-serif text-2xl text-amber-200">{e.year}</span>
                        <span className="text-amber-100">{e.event}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Pill>Unit {unit.id} · {unit.title}</Pill>
                        <ChevronRight className="w-4 h-4 text-slate-500" />
                      </div>
                    </div>
                  </div>
                </Clickable>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ==================== UNITS ====================

const UnitsPage = () => {
  const ctx = React.useContext(DetailContext);
  const masteries = [78, 82, 65, 71, 88, 52, 43, 67, 35];

  const openUnit = (u) => {
    const mastery = masteries[u.id - 1];
    ctx?.openDetail({
      eyebrow: `Unit ${u.id} · ${u.period} · ${u.weight} of exam`,
      eyebrowColor: "red",
      title: u.title,
      subtitle: `Mastery: ${mastery}% · ${u.bigIdea}`,
      askTutor: `Quiz me on Unit ${u.id}: ${u.title}`,
      sections: [
        { heading: "Big Idea", icon: Sparkles, content: u.bigIdea },
        { heading: "Must-Know Content", icon: BookOpen, content: u.mustKnow },
        { heading: "Key People", icon: Star, content: u.keyPeople.join(" · ") },
        { heading: "Topics in This Unit", icon: Layers, content: u.topics },
        { heading: "Likely Essay Angles", icon: Feather, content: u.essayAngles, callout: "AP graders reward sustained arguments. Pick one of these angles and develop it across 4–6 paragraphs with specific evidence." }
      ]
    });
  };

  const openTopic = (topic, unit) => {
    ctx?.openDetail({
      eyebrow: `Unit ${unit.id} Topic`,
      eyebrowColor: "navy",
      title: topic,
      subtitle: `${unit.title} · ${unit.period}`,
      askTutor: `Explain ${topic} in detail`,
      sections: [
        { heading: "What this is", icon: BookOpen, content: `${topic} is a core topic within Unit ${unit.id} (${unit.title}). Understanding this concept is essential for both multiple-choice and free-response questions covering ${unit.period}.` },
        { heading: "Connected unit themes", icon: Sparkles, content: `Within Unit ${unit.id} (${unit.title}), this topic connects to: ${unit.topics.filter(t => t !== topic).join(", ")}.` },
        { heading: "Where it appears on the exam", icon: Target, content: `Unit ${unit.id} represents ${unit.weight} of the AP exam. This topic is likely to appear in MCQ stimuli and may anchor short-answer or essay prompts.`, callout: `Quick win: open the tutor and ask "Quiz me on ${topic}" — getting tested on a topic is the fastest way to identify your gaps.` }
      ]
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <Pill color="cream"><BookOpen className="w-3 h-3" /> Unit Review</Pill>
        <h1 className="font-serif text-4xl text-amber-50 mt-3">All 9 APUSH Units</h1>
        <p className="text-slate-400 mt-2">From contact to contemporary America. Click any unit, topic, or court case to dive deeper.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {UNITS.map((u) => {
          const mastery = masteries[u.id - 1];
          return (
            <div
              key={u.id}
              className={cn("relative overflow-hidden rounded-2xl border border-slate-800 p-6 bg-gradient-to-br hover:border-amber-900/40 transition group", u.color)}
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-100/5 rounded-full blur-3xl group-hover:bg-amber-100/10 transition pointer-events-none" />
              <button
                onClick={() => openUnit(u)}
                className="relative w-full text-left"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-xs text-slate-400 font-mono uppercase tracking-widest">Unit {u.id} · {u.weight}</div>
                    <h3 className="font-serif text-2xl text-amber-50 mt-1 group-hover:text-amber-200 transition">{u.title}</h3>
                    <div className="text-sm text-slate-400 mt-1">{u.period}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-serif text-2xl text-amber-200">{mastery}%</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest">Mastery</div>
                  </div>
                </div>
                <div className="h-1 bg-slate-900/60 rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-gradient-to-r from-amber-400 to-amber-200" style={{ width: `${mastery}%` }} />
                </div>
              </button>
              <div className="flex flex-wrap gap-1.5 relative">
                {u.topics.map((t, i) => (
                  <button
                    key={i}
                    onClick={(ev) => { ev.stopPropagation(); openTopic(t, u); }}
                    className="text-xs px-2 py-0.5 bg-slate-950/60 rounded-md text-slate-400 border border-slate-800/60 hover:bg-amber-950/30 hover:text-amber-200 hover:border-amber-900/50 transition"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-br from-slate-900/60 to-slate-950 border border-slate-800 rounded-2xl p-6">
        <h3 className="font-serif text-xl text-amber-50 mb-4">Landmark Court Cases</h3>
        <p className="text-xs text-slate-500 mb-4">Click any case to read the background, impact, and AP strategy.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {COURT_CASES.map((c, i) => (
            <Clickable
              key={i}
              onClick={() => ctx?.openDetail({
                eyebrow: "Landmark Case",
                eyebrowColor: "red",
                title: c.case,
                subtitle: c.ruling,
                askTutor: `Tell me more about ${c.case}`,
                sections: [
                  { heading: "Background", icon: Scroll, content: c.background },
                  { heading: "Ruling & Impact", icon: Landmark, content: c.impact, callout: c.apTip }
                ]
              })}
            >
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 hover:border-amber-900/50 hover:bg-slate-950/90 transition">
                <div className="flex items-start gap-3">
                  <Landmark className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-medium text-amber-100 text-sm">{c.case}</div>
                    <div className="text-xs text-slate-400 mt-1 leading-relaxed">{c.ruling}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                </div>
              </div>
            </Clickable>
          ))}
        </div>
      </div>
    </div>
  );
};

// helper removed

// ==================== TUTOR CHAT ====================

const TutorChat = ({ open, onClose, pendingPrompt, clearPending }) => {
  const [messages, setMessages] = useState([
    { role: "tutor", text: "Hi! I'm here to help. Ask me anything — about a topic you're confused about, how to write an essay, or just to quiz you. There's no wrong question." }
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  useEffect(() => {
    if (open && pendingPrompt) {
      setMessages((prev) => [...prev, { role: "user", text: pendingPrompt }]);
      setThinking(true);
      const p = pendingPrompt;
      clearPending && clearPending();
      setTimeout(() => {
        setMessages((prev) => [...prev, { role: "tutor", text: findTutorResponse(p) }]);
        setThinking(false);
      }, 900);
    }
  }, [open, pendingPrompt, clearPending]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    setMessages([...messages, userMsg]);
    const q = input;
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "tutor", text: findTutorResponse(q) }]);
      setThinking(false);
    }, 900);
  };

  const quickPrompts = [
    "I'm confused about Reconstruction",
    "Help me start a thesis",
    "What's a DBQ?",
    "Quiz me on the Cold War"
  ];

  if (!open) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] sm:w-96 h-[600px] max-h-[85vh] bg-gradient-to-br from-slate-900 to-slate-950 border border-amber-900/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-800 bg-gradient-to-r from-red-950/30 to-transparent flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-slate-900" />
          </div>
          <div>
            <div className="text-sm font-medium text-amber-100">Your APUSH tutor</div>
            <div className="text-xs text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Here whenever you need
            </div>
          </div>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-slate-800 rounded-md transition">
          <X className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
            <div className={cn(
              "max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line",
              m.role === "user"
                ? "bg-amber-100 text-slate-900 rounded-br-md"
                : "bg-slate-800/80 text-slate-100 border border-slate-700 rounded-bl-md"
            )}>
              {m.text}
            </div>
          </div>
        ))}
        {thinking && (
          <div className="flex justify-start">
            <div className="bg-slate-800/80 border border-slate-700 px-4 py-3 rounded-2xl rounded-bl-md flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {messages.length <= 1 && (
        <div className="px-4 pb-2 flex flex-wrap gap-1.5">
          {quickPrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => { setInput(p); setTimeout(send, 50); }}
              className="text-xs px-2.5 py-1 bg-slate-800/60 border border-slate-700 rounded-full text-slate-300 hover:bg-slate-800 transition"
            >
              {p}
            </button>
          ))}
        </div>
      )}

      <div className="p-3 border-t border-slate-800">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Type your question here..."
            className="flex-1 bg-slate-950/80 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-slate-200 placeholder-slate-500 focus:border-amber-700/60 focus:outline-none"
          />
          <button
            onClick={send}
            disabled={!input.trim()}
            className="p-2 bg-amber-100 text-slate-900 rounded-xl hover:bg-amber-200 transition disabled:opacity-30"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== MAIN APP ====================

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [chatOpen, setChatOpen] = useState(false);
  const [detail, setDetail] = useState(null);
  const [pendingTutorPrompt, setPendingTutorPrompt] = useState(null);
  const [stats, setStats] = useState({
    xp: 4280,
    level: 12,
    streak: 12,
    predictedScore: 4.2,
    questionsAnswered: 247,
    accuracy: 84
  });

  const addXP = (amount) => {
    setStats((s) => ({
      ...s,
      xp: s.xp + amount,
      level: Math.floor((s.xp + amount) / 400) + 1,
      questionsAnswered: s.questionsAnswered + 1
    }));
  };

  const askTutor = (prompt) => {
    setPendingTutorPrompt(prompt);
    setChatOpen(true);
  };

  const renderPage = () => {
    switch (page) {
      case "practice": return <PracticeTest onComplete={() => setStats(s => ({ ...s, predictedScore: Math.min(5, s.predictedScore + 0.1) }))} onXP={addXP} />;
      case "write5": return <HowToWrite5 />;
      case "flashcards": return <Flashcards onXP={addXP} />;
      case "timeline": return <Timeline />;
      case "units": return <UnitsPage />;
      default: return <Dashboard stats={stats} onNavigate={setPage} />;
    }
  };

  return (
    <DetailContext.Provider value={{ openDetail: setDetail }}>
    <div className="min-h-screen bg-slate-950 text-slate-100" style={{
      backgroundImage: "radial-gradient(at 0% 0%, rgba(120, 30, 30, 0.08) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(180, 140, 80, 0.05) 0px, transparent 50%)"
    }}>
      {/* Top bar */}
      <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setPage("dashboard")}>
            <div className="relative">
              <div className="w-9 h-9 bg-gradient-to-br from-red-700 to-red-900 rounded-lg flex items-center justify-center">
                <span className="font-serif font-bold text-amber-100 text-lg">5</span>
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-amber-300 rounded-full border-2 border-slate-950" />
            </div>
            <div>
              <div className="font-serif text-lg text-amber-50 leading-none">APUSH 5 <span className="italic text-amber-200">Academy</span></div>
              <div className="text-xs text-slate-500 mt-0.5">Your study buddy for AP US History</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-900/60 border border-slate-800 rounded-lg">
              <Flame className="w-4 h-4 text-red-400" />
              <span className="text-sm text-amber-100 font-medium">{stats.streak}</span>
              <span className="text-xs text-slate-500">days</span>
            </div>
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-slate-900/60 border border-slate-800 rounded-lg">
              <Zap className="w-4 h-4 text-amber-300" />
              <span className="text-sm text-amber-100 font-medium">{stats.xp.toLocaleString()}</span>
              <span className="text-xs text-slate-500">points</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-200 to-amber-400 flex items-center justify-center text-slate-900 font-serif font-bold">
              P
            </div>
          </div>
        </div>
      </header>

      {/* Main layout */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">
        {/* Sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start space-y-1">
          <div className="text-xs uppercase tracking-widest text-slate-500 font-medium px-4 mb-2">Learn</div>
          <NavItem icon={BarChart3} label="Home" active={page === "dashboard"} onClick={() => setPage("dashboard")} />
          <NavItem icon={FileText} label="Practice questions" active={page === "practice"} onClick={() => setPage("practice")} />
          <NavItem icon={Award} label="Top-score essays" active={page === "write5"} onClick={() => setPage("write5")} />

          <div className="text-xs uppercase tracking-widest text-slate-500 font-medium px-4 mb-2 mt-6">Tools</div>
          <NavItem icon={Layers} label="Flashcards" active={page === "flashcards"} onClick={() => setPage("flashcards")} />
          <NavItem icon={Calendar} label="Timeline" active={page === "timeline"} onClick={() => setPage("timeline")} />
          <NavItem icon={BookOpen} label="All 9 units" active={page === "units"} onClick={() => setPage("units")} />

          <div className="hidden lg:block mt-6 p-4 bg-gradient-to-br from-emerald-950/30 to-slate-900/60 border border-emerald-900/40 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span className="text-xs uppercase tracking-widest text-emerald-300 font-medium">Today's win</span>
            </div>
            <div className="text-sm text-slate-200 mb-2">Just show up. Five minutes counts.</div>
            <div className="h-1.5 bg-slate-900/60 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-amber-300" style={{ width: "65%" }} />
            </div>
            <div className="text-xs text-slate-400 mt-1.5">You're already on a roll</div>
          </div>
        </aside>

        {/* Content */}
        <main className="min-w-0">
          {renderPage()}
        </main>
      </div>

      {/* Floating chat button */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 z-40 group"
          aria-label="Open the tutor chat"
        >
          <div className="absolute inset-0 bg-amber-300 rounded-full blur-lg opacity-40 group-hover:opacity-60 transition" />
          <div className="relative w-14 h-14 bg-gradient-to-br from-amber-100 to-amber-300 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition">
            <MessageCircle className="w-6 h-6 text-slate-900" />
          </div>
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-slate-950" />
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-amber-100 whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none">
            Need help? Ask me anything
          </div>
        </button>
      )}

      <TutorChat open={chatOpen} onClose={() => setChatOpen(false)} pendingPrompt={pendingTutorPrompt} clearPending={() => setPendingTutorPrompt(null)} />

      <DetailModal detail={detail} onClose={() => setDetail(null)} onAskTutor={askTutor} />

      {/* Footer */}
      <footer className="border-t border-slate-800/60 mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-sm text-slate-400">
            You're doing great. Keep going. 🇺🇸
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span>Not affiliated with the College Board</span>
          </div>
        </div>
      </footer>
    </div>
    </DetailContext.Provider>
  );
}
