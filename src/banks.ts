import { readFile } from 'fs/promises';
import { join } from 'path';

type Variation = 'web2' | 'web3' | 'hybrid';

interface BankRecord {
  web2: string[];
  web3: string[];
  hybrid: string[];
}

interface Banks {
  domains: BankRecord;
  personas: BankRecord;
  tech: BankRecord;
}

const dataDir = join(__dirname, '../data');

async function readBank(name: keyof Banks): Promise<BankRecord> {
  const payload = await readFile(join(dataDir, `${name}.json`), 'utf-8');
  return JSON.parse(payload) as BankRecord;
}

export async function loadBanks(): Promise<Banks> {
  const [domains, personas, tech] = await Promise.all([
    readBank('domains'),
    readBank('personas'),
    readBank('tech'),
  ]);
  return { domains, personas, tech };
}

export function sample(list: string[], from?: string): string {
  if (!list.length) return 'None yet';
  const idx = Math.floor(Math.random() * list.length);
  return `${list[idx]}${from ? ` (${from})` : ''}`;
}

export function pickVariation(): Variation {
  const roll = Math.random();
  if (roll < 0.45) return 'web2';
  if (roll < 0.85) return 'web3';
  return 'hybrid';
}
