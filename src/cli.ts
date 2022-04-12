import { generateIdea } from './generator';

async function logIdea() {
  const idea = await generateIdea();
  console.log('=== LunarWorkshop sketch ===');
  console.log(`Focus: ${idea.focus}`);
  console.log(`Mood: ${idea.mood}`);
  console.log(`Tag: ${idea.tagLine}`);
  console.log(`Persona: ${idea.persona}`);
  console.log(`Domain: ${idea.domain}`);
  console.log(`Tech: ${idea.tech}`);
  console.log(`Next: ${idea.followUp}`);
}

if (require.main === module) {
  logIdea();
}

export { logIdea };
