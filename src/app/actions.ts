'use server';

import { suggestConvoyConfiguration, SuggestConvoyConfigurationInput, SuggestConvoyConfigurationOutput } from '@/ai/flows/suggest-convoy-configuration';
import { z } from 'zod';

const SuggestConvoyConfigurationInputSchema = z.object({
  userProfile: z.object({
    vipStatus: z.boolean(),
    pastEvents: z.array(z.string()),
    securityNeeds: z.string()
  }),
  eventDetails: z.object({
    eventType: z.string(),
    locationSecurity: z.string()
  }),
});

export async function getConvoySuggestion(input: SuggestConvoyConfigurationInput): Promise<{ success: boolean; data?: SuggestConvoyConfigurationOutput; error?: string }> {
  const parsedInput = SuggestConvoyConfigurationInputSchema.safeParse(input);
  if (!parsedInput.success) {
    return { success: false, error: 'Invalid input data.' };
  }
  
  try {
    const result = await suggestConvoyConfiguration(parsedInput.data);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get suggestion from AI.' };
  }
}
