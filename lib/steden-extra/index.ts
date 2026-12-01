// Extra plaatsen (1-12-2026): eigen tekst per plaats voor /website-laten-maken/[stad] en /maatwerk-software/[stad].
import type { Stad } from '../steden';
import { STEDEN_1, SOFTWARE_1 } from './deel-1';
import { STEDEN_2, SOFTWARE_2 } from './deel-2';
import { STEDEN_3, SOFTWARE_3 } from './deel-3';
import { STEDEN_4, SOFTWARE_4 } from './deel-4';
import { STEDEN_5, SOFTWARE_5 } from './deel-5';
import { STEDEN_6, SOFTWARE_6 } from './deel-6';
import { STEDEN_7, SOFTWARE_7 } from './deel-7';

export const STEDEN_EXTRA: Stad[] = [...STEDEN_1, ...STEDEN_2, ...STEDEN_3, ...STEDEN_4, ...STEDEN_5, ...STEDEN_6, ...STEDEN_7];
export const SOFTWARE_EXTRA: Record<string, string> = { ...SOFTWARE_1, ...SOFTWARE_2, ...SOFTWARE_3, ...SOFTWARE_4, ...SOFTWARE_5, ...SOFTWARE_6, ...SOFTWARE_7 };
