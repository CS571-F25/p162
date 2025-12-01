import { Card, Col, ProgressBar, Row } from 'react-bootstrap';

export default function StatsGrid({ stats = [] }) {
    if (!stats.length) return null
    return <Row xs={1} md={3} className="g-3" as="section" aria-label="Today’s snapshot" role="list">
        {stats.map(stat => (
            <Col key={stat.id} role="listitem">
                <Card className="h-100 stat-card">
                    <Card.Body>
                        <p className="text-uppercase text-body-secondary small fw-semibold mb-2">{stat.label}</p>
                        <div className="d-flex align-items-baseline justify-content-between">
                            <span className="stat-value">{stat.value}</span>
                            {stat.badge && <span className="badge rounded-pill bg-secondary-subtle text-secondary">{stat.badge}</span>}
                        </div>
                        {stat.sublabel && <p className="text-body-secondary mb-3">{stat.sublabel}</p>}
                        {typeof stat.progress === 'number' && (
                            <ProgressBar
                                now={stat.progress}
                                aria-valuenow={stat.progress}
                                aria-valuemin={0}
                                aria-valuemax={100}
                                visuallyHidden
                                label={`${stat.progress}%`}
                            />
                        )}
                        {stat.meta && <p className="stat-meta text-body-secondary mt-3 mb-0">{stat.meta}</p>}
                    </Card.Body>
                </Card>
            </Col>
        ))}
    </Row>
}


