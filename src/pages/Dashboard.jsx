import { Row, Col, Tabs, Tab } from 'react-bootstrap';
import GoalCard from '../components/GoalCard';
import StreakBadge from '../components/StreakBadge';
import ProgressChart from '../components/ProgressChart';
import ProgressSummary from '../components/ProgressSummary';
import { useData } from '../context/DataContext';
import { weekdayLabels } from '../utils/date';

export default function Dashboard() {
    const { goals, aggregates } = useData()
    const { today, weekDates, series, metDays } = aggregates
    return <div>
        <h1 className="page-header">Dashboard</h1>
        <p className="visually-hidden">Overview of your daily wellness progress</p>
        <Row as="section" aria-labelledby="goals-heading" className="gy-3 page-section">
            <Col xs={12}>
                <h2 id="goals-heading">Today’s Goals</h2>
                <StreakBadge days={metDays.size} />
                <GoalCard title="Hydration" current={today.water} target={goals.waterGlasses} unit="glasses" />
                <GoalCard title="Exercise" current={today.exercise} target={goals.exerciseMinutes} unit="minutes" />
                <GoalCard title="Meditation" current={today.meditation} target={goals.meditationMinutes} unit="minutes" />
            </Col>
            <Col xs={12}>
                <h2>Progress</h2>
                <ProgressSummary text={summaryText(today, goals)} />
                <div className="mt-3 p-3 border rounded-3">
                    <Tabs id="progress-tabs" defaultActiveKey="water" className="mb-3" role="tablist">
                        <Tab eventKey="water" title="Hydration" tabClassName="focus-ring">
                            <ProgressChart labels={weekdayLabels(weekDates)} data={weekDates.map(d => series.water[d])} label="Hydration (glasses)" />
                        </Tab>
                        <Tab eventKey="exercise" title="Exercise" tabClassName="focus-ring">
                            <ProgressChart labels={weekdayLabels(weekDates)} data={weekDates.map(d => series.exercise[d])} label="Exercise (min)" />
                        </Tab>
                        <Tab eventKey="meditation" title="Meditation" tabClassName="focus-ring">
                            <ProgressChart labels={weekdayLabels(weekDates)} data={weekDates.map(d => series.meditation[d])} label="Meditation (min)" />
                        </Tab>
                    </Tabs>
                </div>
            </Col>
        </Row>
    </div>
}

function summaryText(today, goals) {
    const remainingWater = Math.max(0, goals.waterGlasses - today.water)
    const remainingEx = Math.max(0, goals.exerciseMinutes - today.exercise)
    const remainingMed = Math.max(0, goals.meditationMinutes - today.meditation)
    if (remainingWater === 0 && remainingEx === 0 && remainingMed === 0) return 'Amazing! All goals met today.'
    return `Keep going: ${remainingWater} glasses water, ${remainingEx} min exercise, ${remainingMed} min meditation remaining.`
}


