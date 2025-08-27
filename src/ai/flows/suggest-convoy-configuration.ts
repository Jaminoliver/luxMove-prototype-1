'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting convoy configurations based on user profile and event type.
 *
 * - suggestConvoyConfiguration - A function that handles the convoy configuration suggestion process.
 * - SuggestConvoyConfigurationInput - The input type for the suggestConvoyConfiguration function.
 * - SuggestConvoyConfigurationOutput - The return type for the suggestConvoyConfiguration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestConvoyConfigurationInputSchema = z.object({
  userProfile: z.object({
    vipStatus: z.boolean().describe('Whether the user is a VIP.'),
    pastEvents: z.array(z.string()).describe('List of past event types the user has attended.'),
    securityNeeds: z.string().describe('Description of the users security needs, if any.')
  }).describe('The profile of the user requesting a convoy configuration.'),
  eventDetails: z.object({
    eventType: z.string().describe('The type of event for which the convoy is needed (e.g., gala, business meeting, airport transfer).'),
    locationSecurity: z.string().describe('A description of the security conditions at the event location')
  }).describe('Details about the event for which the convoy is being planned.'),
});
export type SuggestConvoyConfigurationInput = z.infer<typeof SuggestConvoyConfigurationInputSchema>;

const SuggestConvoyConfigurationOutputSchema = z.object({
  suggestedVehicles: z.array(z.string()).describe('A list of suggested vehicle types for the convoy configuration.'),
  suggestedEscorts: z.number().describe('The suggested number of security escorts for the convoy.'),
  configurationNotes: z.string().describe('Additional notes or recommendations regarding the convoy configuration.'),
});
export type SuggestConvoyConfigurationOutput = z.infer<typeof SuggestConvoyConfigurationOutputSchema>;

export async function suggestConvoyConfiguration(input: SuggestConvoyConfigurationInput): Promise<SuggestConvoyConfigurationOutput> {
  return suggestConvoyConfigurationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestConvoyConfigurationPrompt',
  input: {schema: SuggestConvoyConfigurationInputSchema},
  output: {schema: SuggestConvoyConfigurationOutputSchema},
  prompt: `You are an expert in security and logistics, specializing in creating convoy configurations for high-net-worth individuals.

Based on the user's profile and the event details, suggest an optimal convoy configuration.

Consider the following factors:

*   User VIP status: VIP users may require a higher level of security and more luxurious vehicles.
*   Past events: The types of events the user has attended in the past can provide insights into their preferences and security needs.
*   Event type: Different events require different convoy configurations (e.g., a gala vs. a business meeting).
*   Location security: The security conditions at the event location should be taken into account.
*   Users security needs: Description of the users security needs, if any.

User Profile:
VIP Status: {{userProfile.vipStatus}}
Past Events: {{#each userProfile.pastEvents}}{{{this}}}, {{/each}}
Security Needs: {{userProfile.securityNeeds}}

Event Details:
Event Type: {{eventDetails.eventType}}
Location Security: {{eventDetails.locationSecurity}}

Based on the above information, provide a suggested convoy configuration, including the types of vehicles, number of escorts, and any additional notes or recommendations.
`,
});

const suggestConvoyConfigurationFlow = ai.defineFlow(
  {
    name: 'suggestConvoyConfigurationFlow',
    inputSchema: SuggestConvoyConfigurationInputSchema,
    outputSchema: SuggestConvoyConfigurationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
