import { Button, ButtonGroup, Card, Form } from 'react-bootstrap';

const FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'water', label: 'Hydration' },
    { id: 'exercise', label: 'Exercise' },
    { id: 'meditation', label: 'Meditation' },
]

const RANGES = [
    { id: 'all', label: 'All time' },
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'Last 7 days' },
]

export default function ActivityFilters({ activeFilter, onFilterChange, range, onRangeChange }) {
    return <Card className="p-3" as="section" aria-labelledby="filter-heading">
        <h2 id="filter-heading" className="h5">Filters</h2>
        <p className="text-body-secondary">Refine the log to find specific entries.</p>
        <div className="d-flex flex-column flex-lg-row gap-3 align-items-lg-center">
            <ButtonGroup role="group" aria-label="Filter by activity type">
                {FILTERS.map(option => (
                    <Button
                        key={option.id}
                        variant={activeFilter === option.id ? 'primary' : 'outline-primary'}
                        onClick={() => onFilterChange(option.id)}
                        aria-pressed={activeFilter === option.id}
                    >
                        {option.label}
                    </Button>
                ))}
            </ButtonGroup>
            <Form.Group controlId="range-filter" className="ms-lg-auto w-100">
                <Form.Label className="visually-hidden">Filter by date range</Form.Label>
                <Form.Select value={range} onChange={e => onRangeChange(e.target.value)} aria-label="Filter by date range">
                    {RANGES.map(option => (
                        <option key={option.id} value={option.id}>{option.label}</option>
                    ))}
                </Form.Select>
            </Form.Group>
        </div>
    </Card>
}


