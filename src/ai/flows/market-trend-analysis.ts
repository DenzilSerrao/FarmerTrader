'use server';

/**
 * @fileOverview Provides AI-driven market trend analysis and pricing strategies for farmers.
 *
 * - analyzeMarketTrends - Analyzes market data and provides insights.
 * - MarketTrendAnalysisInput - The input type for the analyzeMarketTrends function.
 * - MarketTrendAnalysisOutput - The return type for the analyzeMarketTrends function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MarketTrendAnalysisInputSchema = z.object({
  cropType: z.string().describe('The type of crop to analyze (e.g., tomatoes, corn).'),
  location: z.string().describe('The geographic location for the market analysis.'),
  historicalData: z
    .string()
    .optional()
    .describe('Optional historical market data to consider.'),
  produceQuantity: z
    .number()
    .optional()
    .describe('The quantity of produce the farmer has available.'),
});
export type MarketTrendAnalysisInput = z.infer<typeof MarketTrendAnalysisInputSchema>;

const MarketTrendAnalysisOutputSchema = z.object({
  marketTrendSummary: z.string().describe('A summary of the current market trends.'),
  optimalPricingStrategy: z
    .string()
    .describe('Recommended pricing strategy based on the analysis.'),
  listingGuidance: z.string().describe('Guidance on when and how to list the produce for sale.'),
});
export type MarketTrendAnalysisOutput = z.infer<typeof MarketTrendAnalysisOutputSchema>;

export async function analyzeMarketTrends(
  input: MarketTrendAnalysisInput
): Promise<MarketTrendAnalysisOutput> {
  return marketTrendAnalysisFlow(input);
}

const marketTrendAnalysisPrompt = ai.definePrompt({
  name: 'marketTrendAnalysisPrompt',
  input: {schema: MarketTrendAnalysisInputSchema},
  output: {schema: MarketTrendAnalysisOutputSchema},
  prompt: `You are an AI assistant that provides market trend analysis and pricing strategies for farmers.

  Analyze the current market trends for {{cropType}} in {{location}}. Consider any provided historical data:
  {{#if historicalData}}
  Historical Data: {{historicalData}}
  {{else}}
  No historical data provided.
  {{/if}}

  {{#if produceQuantity}}
  The farmer has a quantity of {{produceQuantity}} available.
  {{/if}}

  Provide a summary of the market trends, an optimal pricing strategy, and guidance on when and how to list the produce for sale to maximize profits.
  Make sure the output is formatted as JSON conforming to the MarketTrendAnalysisOutputSchema schema description.
  `,
});

const marketTrendAnalysisFlow = ai.defineFlow(
  {
    name: 'marketTrendAnalysisFlow',
    inputSchema: MarketTrendAnalysisInputSchema,
    outputSchema: MarketTrendAnalysisOutputSchema,
  },
  async input => {
    const {output} = await marketTrendAnalysisPrompt(input);
    return output!;
  }
);
