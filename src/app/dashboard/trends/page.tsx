import { MarketTrendsForm } from '@/components/market-trends-form';

export default function TrendsPage() {
  return (
    <div className="flex flex-col gap-6">
       <div>
        <h1 className="text-2xl font-bold tracking-tight">Market Trends</h1>
        <p className="text-muted-foreground">
          Leverage AI to analyze market trends and optimize your sales strategy.
        </p>
      </div>
      <MarketTrendsForm />
    </div>
  );
}
