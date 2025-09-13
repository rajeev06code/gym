'use server';

/**
 * @fileOverview Generates a personalized workout plan based on user input.
 *
 * - generatePersonalizedWorkoutPlan - A function that generates a personalized workout plan.
 * - GeneratePersonalizedWorkoutPlanInput - The input type for the generatePersonalizedWorkoutPlan function.
 * - GeneratePersonalizedWorkoutPlanOutput - The return type for the generatePersonalizedWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedWorkoutPlanInputSchema = z.object({
  fitnessGoals: z
    .string()
    .describe("The user's fitness goals (e.g., lose weight, build muscle, improve endurance)."),
  preferences: z
    .string()
    .describe('The user’s workout preferences (e.g., cardio, strength training, yoga).'),
  availableEquipment: z
    .string()
    .describe('The equipment available to the user (e.g., dumbbells, treadmill, bodyweight only).'),
  experienceLevel: z
    .string()
    .describe('The user’s experience level (beginner, intermediate, advanced).'),
  daysPerWeek: z
    .number()
    .describe('The number of days per week the user can workout.'),
});
export type GeneratePersonalizedWorkoutPlanInput = z.infer<
  typeof GeneratePersonalizedWorkoutPlanInputSchema
>;

const GeneratePersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z.string().describe('A personalized workout plan for the user.'),
});
export type GeneratePersonalizedWorkoutPlanOutput = z.infer<
  typeof GeneratePersonalizedWorkoutPlanOutputSchema
>;

export async function generatePersonalizedWorkoutPlan(
  input: GeneratePersonalizedWorkoutPlanInput
): Promise<GeneratePersonalizedWorkoutPlanOutput> {
  return generatePersonalizedWorkoutPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedWorkoutPlanPrompt',
  input: {schema: GeneratePersonalizedWorkoutPlanInputSchema},
  output: {schema: GeneratePersonalizedWorkoutPlanOutputSchema},
  prompt: `You are an AI fitness trainer. Generate a personalized workout plan for the user based on their fitness goals, preferences, available equipment, experience level, and days per week they can workout.

Fitness Goals: {{{fitnessGoals}}}
Preferences: {{{preferences}}}
Available Equipment: {{{availableEquipment}}}
Experience Level: {{{experienceLevel}}}
Days per week: {{{daysPerWeek}}}

Workout Plan:`,
});

const generatePersonalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedWorkoutPlanFlow',
    inputSchema: GeneratePersonalizedWorkoutPlanInputSchema,
    outputSchema: GeneratePersonalizedWorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
