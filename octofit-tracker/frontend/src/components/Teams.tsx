import { CapabilityCard } from './CapabilityCard.js';
import { useApiData } from '../hooks/useApiData.js';

type Team = { name: string; mascot?: string; members?: string[] };

export default function Teams() {
  const { data, loading, error } = useApiData<{ teams: Team[] }>('/api/teams');
  const teams = data?.teams ?? [];

  return (
    <CapabilityCard
      title="Teams"
      description="Manage teams and members."
      loading={loading}
      error={error}
      empty={teams.length === 0}
      emptyText="No teams yet."
    >
      <ul>
        {teams.map((team) => (
          <li key={team.name}>
            {team.name}{team.mascot ? ` (${team.mascot})` : ''}
            {team.members && team.members.length > 0 && <span> — Members: {team.members.join(', ')}</span>}
          </li>
        ))}
      </ul>
    </CapabilityCard>
  );
}
