'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { analyzeMarketTrends, MarketTrendAnalysisOutput } from '@/ai/flows/market-trend-analysis';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Terminal, Lightbulb, ListChecks, Loader2 } from 'lucide-react';

const initialState: {
  result?: MarketTrendAnalysisOutput;
  error?: string;
} = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Analyze Market
    </Button>
  );
}

export function MarketTrendsForm() {
  const [state, formAction] = useFormState(analyzeMarketTrends, initialState);

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Market Analysis</CardTitle>
            <CardDescription>
              Enter crop details to get AI-powered market insights and pricing strategies.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <div>
                <Label htmlFor="cropType">Crop Type</Label>
                <Input id="cropType" name="cropType" placeholder="e.g., Tomatoes" required />
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input id="location" name="location" placeholder="e.g., California" required />
              </div>
              <div>
                <Label htmlFor="produceQuantity">Available Quantity (Optional)</Label>
                <Input id="produceQuantity" name="produceQuantity" type="number" placeholder="e.g., 100" />
              </div>
              <div>
                <Label htmlFor="historicalData">Historical Data (Optional)</Label>
                <Textarea
                  id="historicalData"
                  name="historicalData"
                  placeholder="e.g., Last year, prices were $2/lb in summer..."
                />
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        {state.error && (
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}
        {state.result ? (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Terminal className="h-5 w-5 text-primary" /> Market Trend Summary
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{state.result.marketTrendSummary}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" /> Optimal Pricing Strategy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{state.result.optimalPricingStrategy}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ListChecks className="h-5 w-5 text-primary" /> Listing Guidance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{state.result.listingGuidance}</p>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="flex h-full items-center justify-center rounded-lg border border-dashed bg-card">
            <div className="text-center">
              <p className="text-lg font-medium">Your analysis will appear here.</p>
              <p className="text-sm text-muted-foreground">
                Fill out the form to get started.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
