import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import { IdeaPlan } from './generator';

const store = join(__dirname, '../stories');

function renderIdea(idea: IdeaPlan) {
  return `# LunarWorkshop journal entry

- **Focus:** ${idea.focus}
- **Mood:** ${idea.mood}
- **Persona:** ${idea.persona}
- **Domain:** ${idea.domain}
- **Tech stack:** ${idea.tech}
- **Tag line:** ${idea.tagLine}
- **Follow up:** ${idea.followUp}
`;
}

export async function stashIdea(idea: IdeaPlan) {
  await mkdir(store, { recursive: true });
  const filename = `${new Date().toISOString().replace(/[:.]/g, '-')}.md`;
  const content = `${renderIdea(idea)}
*Logged from LunarWorkshop.*
`;
  await writeFile(join(store, filename), content, 'utf-8');
  return filename;
}
