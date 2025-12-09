import { config } from 'dotenv';
config();

import '@/ai/flows/generate-legal-documents.ts';
import '@/ai/flows/analyze-app-code.ts';
import '@/ai/flows/generate-avatar.ts';
import '@/ai/flows/guide-chat.ts';
import '@/ai/flows/transcribe-and-parse-onboarding.ts';
import '@/ai/flows/negotiate-consent.ts';
import '@/ai/flows/conduct-dpia.ts';
