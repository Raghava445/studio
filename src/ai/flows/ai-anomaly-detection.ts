'use server';
/**
 * @fileOverview An AI agent for detecting anomalies in production data.
 *
 * - detectAnomaly - A function that handles the anomaly detection process.
 * - AnomalyDetectionInput - The input type for the detectAnomaly function.
 * - AnomalyDetectionOutput - The return type for the detectAnomaly function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnomalyDetectionInputSchema = z.object({
  productionData: z
    .string()
    .describe(
      'JSON string representing production metrics over time. Example: [{ "timestamp": "2023-10-26T10:00:00Z", "unitsProduced": 150, "defectRate": 0.02 }, ...]'
    ),
  context: z
    .string()
    .optional()
    .describe(
      'Additional context about the production line, process, or expected behavior.'
    ),
});
export type AnomalyDetectionInput = z.infer<typeof AnomalyDetectionInputSchema>;

const AnomalyDetectionOutputSchema = z.object({
  anomalyDetected: z
    .boolean()
    .describe('True if an unusual pattern or deviation was detected, false otherwise.'),
  description: z
    .string()
    .describe(
      'A detailed description of the detected anomaly, including what makes it unusual.'
    ),
  potentialCauses: z
    .array(z.string())
    .describe('A list of potential causes for the anomaly.'),
  suggestedActions: z
    .array(z.string())
    .describe('A list of suggested actions to investigate or resolve the anomaly.'),
});
export type AnomalyDetectionOutput = z.infer<typeof AnomalyDetectionOutputSchema>;

export async function detectAnomaly(
  input: AnomalyDetectionInput
): Promise<AnomalyDetectionOutput> {
  return anomalyDetectionFlow(input);
}

const anomalyDetectionPrompt = ai.definePrompt({
  name: 'anomalyDetectionPrompt',
  input: {schema: AnomalyDetectionInputSchema},
  output: {schema: AnomalyDetectionOutputSchema},
  prompt: `You are an AI-powered anomaly detection system for production data. Your task is to analyze the provided production metrics and identify any unusual patterns or significant deviations.

Analyze the following production data:
Production Data: {{{productionData}}}

{{#if context}}
Additional Context: {{{context}}}
{{/if}}

Based on this data, determine if an anomaly is present. If an anomaly is detected, provide a detailed description of it, list potential causes, and suggest actionable steps to address it.

Respond with a JSON object conforming to the AnomalyDetectionOutputSchema.`,
});

const anomalyDetectionFlow = ai.defineFlow(
  {
    name: 'anomalyDetectionFlow',
    inputSchema: AnomalyDetectionInputSchema,
    outputSchema: AnomalyDetectionOutputSchema,
  },
  async input => {
    const {output} = await anomalyDetectionPrompt(input);
    return output!;
  }
);
