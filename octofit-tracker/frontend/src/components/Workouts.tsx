import { CapabilityCard } from './CapabilityCard.js';
import { useApiData } from '../hooks/useApiData.js';

type WorkoutSuggestion = { title: string; focus?: string; minutes?: number; reason?: string };
const userEmail = 'mona@example.com';

export default function Workouts() {
  const { data, loading, error } = useApiData<{ suggestions: WorkoutSuggestion[] }>(
    `/api/workouts/suggestions/${encodeURIComponent(userEmail)}`,
  );
  const suggestions = data?.suggestions ?? [];

  return (
    <CapabilityCard
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      loading={loading}
      error={error}
      empty={suggestions.length === 0}
      emptyText="No workout suggestions available."
    >
      <ul>
        {suggestions.map((suggestion) => (
          <li key={suggestion.title}>
            <strong>{suggestion.title}</strong>
            {suggestion.focus && ` — ${suggestion.focus}`}
            {suggestion.minutes !== undefined && `, ${suggestion.minutes} minutes`}
            {suggestion.reason && <p>{suggestion.reason}</p>}
          </li>
        ))}
      </ul>
    </CapabilityCard>
  );
}
