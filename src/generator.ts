import { loadBanks, pickVariation, sample } from './banks';

const moods = [
  'curious but tired',
  'restless with small wins',
  'quietly confident',
  'eager to simplify',
  'hungry for a feeling of control',
];

const followUps = [
  'draft wireframes, even if they are rough',
  'write a quick journal entry about how the build feels',
  'prototype hooks with a single page',
  'share a screenshot to hold yourself accountable',
  'set a reminder to revisit the idea with more energy',
];

export interface IdeaPlan {
  focus: 'web2' | 'web3' | 'hybrid';
  domain: string;
  persona: string;
  tech: string;
  mood: string;
  followUp: string;
  tagLine: string;
}

function pickTagline(stockDomain: string, focus: IdeaPlan['focus']) {
  return `${focus === 'web3' ? 'On-chain' : focus === 'hybrid' ? 'Bridge' : 'Everyday'} twist on ${stockDomain}`;
}

function pickMood() {
  return moods[Math.floor(Math.random() * moods.length)];
}

export async function generateIdea(focusOverride?: IdeaPlan['focus']): Promise<IdeaPlan> {
  const banks = await loadBanks();
  const focus = focusOverride ?? pickVariation();
  const domain = sample(banks.domains[focus]);
  const persona = sample(banks.personas[focus]);
  const tech = sample(banks.tech[focus]);
  const mood = pickMood();
  const followUp = followUps[Math.floor(Math.random() * followUps.length)];
  const tagLine = pickTagline(domain, focus);
  return { focus, domain, persona, tech, mood, followUp, tagLine };
}
