import { Badge } from 'react-bootstrap';

export default function StreakBadge({ label = 'Streak', days = 0 }) {
    return <Badge bg={days > 0 ? 'success' : 'secondary'} aria-label={`${label}: ${days} days`}>
        🔥 {days} day{days === 1 ? '' : 's'}
    </Badge>
}


