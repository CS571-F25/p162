import { Row, Col, Tabs, Tab } from 'react-bootstrap';
import GoalCard from '../components/GoalCard';
import StreakBadge from '../components/StreakBadge';
import ProgressChart from '../components/ProgressChart';
import ProgressSummary from '../components/ProgressSummary';
import { useData } from '../context/DataContext';
import { weekdayLabels } from '../utils/date';
import HeroBanner from '../components/HeroBanner';
import StatsGrid from '../components/StatsGrid';
import DailyFocusCard from '../components/DailyFocusCard';
import WellnessTips from '../components/WellnessTips';

export default function Dashboard() {
    const { goals, aggregates, logs } = useData()
    const { today, weekDates, series, metDays, weeklyCompletion } = aggregates
    const statCards = buildStats(today, goals, aggregates, logs)
    return <div className="dashboard-page">
        <HeroBanner />
        <section className="page-section" aria-labelledby="snapshot-heading">
            <h2 id="snapshot-heading" className="visually-hidden">Today’s snapshot</h2>
            <StatsGrid stats={statCards} />
        </section>
        <Row as="section" aria-labelledby="goals-heading" className="gy-3 page-section">
            <Col xs={12}>
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                    <div>
                        <h2 id="goals-heading" className="mb-0">Today’s goals</h2>
                        <p className="text-body-secondary mb-0">Keep the streak alive by completing all three pillars.</p>
                    </div>
                    <StreakBadge days={metDays.size} />
                </div>
                <GoalCard title="Hydration" current={today.water} target={goals.waterGlasses} unit="glasses" />
                <GoalCard title="Exercise" current={today.exercise} target={goals.exerciseMinutes} unit="minutes" />
                <GoalCard title="Meditation" current={today.meditation} target={goals.meditationMinutes} unit="minutes" />
            </Col>
            <Col xs={12}>
                <h2>Progress trends</h2>
                <ProgressSummary text={summaryText(today, goals)} />
                <div className="mt-3 p-3 border rounded-3">
                    <Tabs id="progress-tabs" defaultActiveKey="water" className="mb-3" role="tablist">
                        <Tab eventKey="water" title="Hydration" tabClassName="focus-ring">
                            <ProgressChart labels={weekdayLabels(weekDates)} data={weekDates.map(d => series.water[d])} label="Hydration (glasses)" />
                            <p className="text-body-secondary mt-2">{weeklyCompletion.water}% weekly hydration completion</p>
                        </Tab>
                        <Tab eventKey="exercise" title="Exercise" tabClassName="focus-ring">
                            <ProgressChart labels={weekdayLabels(weekDates)} data={weekDates.map(d => series.exercise[d])} label="Exercise (min)" />
                            <p className="text-body-secondary mt-2">{weeklyCompletion.exercise}% weekly exercise completion</p>
                        </Tab>
                        <Tab eventKey="meditation" title="Meditation" tabClassName="focus-ring">
                            <ProgressChart labels={weekdayLabels(weekDates)} data={weekDates.map(d => series.meditation[d])} label="Meditation (min)" />
                            <p className="text-body-secondary mt-2">{weeklyCompletion.meditation}% weekly meditation completion</p>
                        </Tab>
                    </Tabs>
                </div>
            </Col>
        </Row>
        <section className="page-section" aria-labelledby="planning-heading">
            <h2 id="planning-heading" className="visually-hidden">Personal planning tools</h2>
            <Row className="gy-4">
                <Col lg={6}><DailyFocusCard /></Col>
                <Col lg={6}><WellnessTips /></Col>
            </Row>
        </section>
    </div>
}

function summaryText(today, goals) {
    const remainingWater = Math.max(0, goals.waterGlasses - today.water)
    const remainingEx = Math.max(0, goals.exerciseMinutes - today.exercise)
    const remainingMed = Math.max(0, goals.meditationMinutes - today.meditation)
    if (remainingWater === 0 && remainingEx === 0 && remainingMed === 0) return 'Amazing! All goals met today.'
    return `Keep going: ${remainingWater} glasses water, ${remainingEx} min exercise, ${remainingMed} min meditation remaining.`
}

function buildStats(today, goals, aggregates, logs) {
    if (!aggregates) return []
    const hydrationProgress = Math.min(100, Math.round((today.water / Math.max(1, goals.waterGlasses)) * 100))
    const exerciseProgress = Math.min(100, Math.round((today.exercise / Math.max(1, goals.exerciseMinutes)) * 100))
    const meditationProgress = Math.min(100, Math.round((today.meditation / Math.max(1, goals.meditationMinutes)) * 100))
    return [
        {
            id: 'hydration',
            label: 'Hydration',
            value: `${today.water}/${goals.waterGlasses}`,
            sublabel: 'Glasses logged today',
            progress: hydrationProgress,
            meta: `${aggregates.weeklyCompletion.water}% weekly completion`,
        },
        {
            id: 'exercise',
            label: 'Exercise',
            value: `${today.exercise}/${goals.exerciseMinutes} min`,
            sublabel: 'Movement minutes today',
            progress: exerciseProgress,
            meta: `${aggregates.weeklyCompletion.exercise}% weekly completion`,
        },
        {
            id: 'meditation',
            label: 'Meditation',
            value: `${today.meditation}/${goals.meditationMinutes} min`,
            sublabel: 'Mindful minutes today',
            progress: meditationProgress,
            meta: `${logs.length} total entries logged`,
            badge: `${aggregates.metDays.size} goal days`,
        },
    ]
}


