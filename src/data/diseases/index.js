import { diabetesData } from './diabetes';
import { choleraData } from './cholera';
import { tuberculosisData } from './tuberculosis';
import { hypertensionData } from './hypertension';
import { malariaData } from './malaria';

export const DISEASES = [
  diabetesData,
  choleraData,
  tuberculosisData,
  hypertensionData,
  malariaData
];

export const DISEASE_MAP = Object.fromEntries(DISEASES.map((d) => [d.slug, d]));

export const SECTION_ORDER = [
  'causes',
  'symptoms',
  'diagnosis',
  'prevention',
  'vaccination',
  'treatment'
];
