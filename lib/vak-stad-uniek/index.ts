import type { VakStadUniek } from './types';
import { DEEL_1 } from './deel-1';
import { DEEL_2 } from './deel-2';
import { DEEL_3 } from './deel-3';
import { DEEL_4 } from './deel-4';
import { DEEL_5 } from './deel-5';

/** Sleutel: `${stad}/${branche}`, bv. "barneveld/autobedrijven". */
export const VAK_STAD_UNIEK: Record<string, VakStadUniek> = { ...DEEL_1, ...DEEL_2, ...DEEL_3, ...DEEL_4, ...DEEL_5 };
