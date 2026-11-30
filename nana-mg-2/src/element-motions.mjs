import {elementMotionsFixes} from './element-motions-fixes.mjs';
import {elementMotionsEarly} from './element-motions-early.mjs';
import {elementMotionsMiddle} from './element-motions-middle.mjs';
import {elementMotionsLate} from './element-motions-late.mjs';
export const elementMotions=[...elementMotionsEarly,...elementMotionsMiddle,...elementMotionsLate,...elementMotionsFixes];
export function resolveElementMotions(overrides={}){return elementMotions.map(spec=>({...spec,...overrides[spec.id],tracks:{...spec.tracks,...overrides[spec.id]?.tracks}}));}
