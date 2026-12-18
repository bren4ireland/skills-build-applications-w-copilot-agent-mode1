import { CapabilityCard } from './CapabilityCard.js';
import { useApiData } from '../hooks/useApiData.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const { data, loading, error } = useApiData<{ leaderboard: LeaderboardEntry[] }>('/api/leaderboard');
  const leaderboard = data?.leaderboard ?? [];

  return (
    <CapabilityCard
      title="Leaderboard"
      description="Compare team point totals."
      loading={loading}
      error={error}
      empty={leaderboard.length === 0}
      emptyText="No leaderboard rankings yet."
    >
      <ol>
        {leaderboard.map((entry) => (
          <li key={entry.rank}>
            #{entry.rank} {entry.teamName}: {entry.totalPoints} points
          </li>
        ))}
      </ol>
    </CapabilityCard>
  );
}
