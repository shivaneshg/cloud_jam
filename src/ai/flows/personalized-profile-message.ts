'use server';

/**
 * @fileOverview Generates a personalized message for a user's profile page based on their study jam progress.
 *
 * - generatePersonalizedMessage - A function that generates a personalized message.
 * - PersonalizedMessageInput - The input type for the generatePersonalizedMessage function.
 * - PersonalizedMessageOutput - The return type for the generatePersonalizedMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedMessageInputSchema = z.object({
  userName: z.string().describe('The name of the user.'),
  badgesCompleted: z.number().describe('The number of badges the user has completed.'),
  arcadeScore: z.number().describe('The user\'s score in the arcade games.'),
  creditsRedeemed: z.boolean().describe('Whether the user has redeemed their credits.'),
});
export type PersonalizedMessageInput = z.infer<typeof PersonalizedMessageInputSchema>;

const PersonalizedMessageOutputSchema = z.object({
  message: z.string().describe('The personalized message for the user.'),
});
export type PersonalizedMessageOutput = z.infer<typeof PersonalizedMessageOutputSchema>;

export async function generatePersonalizedMessage(input: PersonalizedMessageInput): Promise<PersonalizedMessageOutput> {
  return personalizedMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedMessagePrompt',
  input: {schema: PersonalizedMessageInputSchema},
  output: {schema: PersonalizedMessageOutputSchema},
  prompt: `You are an AI assistant creating personalized messages for users of the Google Cloud Study Jam.

  Based on the user's progress, create a short, encouraging message. Acknowledge their achievements and motivate them to continue learning.

  User Name: {{{userName}}}
  Badges Completed: {{{badgesCompleted}}}
  Arcade Score: {{{arcadeScore}}}
  Credits Redeemed: {{#if creditsRedeemed}}Yes{{else}}No{{/if}}

  Personalized Message:`,
});

const personalizedMessageFlow = ai.defineFlow(
  {
    name: 'personalizedMessageFlow',
    inputSchema: PersonalizedMessageInputSchema,
    outputSchema: PersonalizedMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
