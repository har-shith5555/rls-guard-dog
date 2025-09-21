interface AnalyticsProps {
  avgScore: number;
  maxScore: number;
  minScore: number;
}

export default function AnalyticsCards({ avgScore, maxScore, minScore }: AnalyticsProps) {
  return (
    <div className="flex gap-6 mb-6 flex-wrap">
      {[
        { title: 'Average Score', value: avgScore },
        { title: 'Highest Score', value: maxScore },
        { title: 'Lowest Score', value: minScore },
      ].map((card) => (
        <div key={card.title} className="bg-white shadow-md rounded p-4 flex-1 min-w-[150px]">
          <h2 className="text-gray-500 text-sm">{card.title}</h2>
          <p className="text-xl font-semibold">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
