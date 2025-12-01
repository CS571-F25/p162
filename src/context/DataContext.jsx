import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { loadGoals, saveGoals, loadLogs, saveLogs } from '../utils/storage';
import { lastNDates, toISODate } from '../utils/date';
import { useAuth } from './AuthContext';

const FALLBACK_GOALS = { waterGlasses: 8, exerciseMinutes: 30, meditationMinutes: 10 }

const DataContext = createContext({ goals: null, logs: [], addLog: () => {}, deleteLog: () => {}, updateGoals: () => {}, aggregates: null, clearLogs: () => {} })

function aggregateLogs(logs = [], goals = FALLBACK_GOALS) {
    const safeGoals = { ...FALLBACK_GOALS, ...(goals || {}) }
    const todayISO = toISODate(new Date())
    const today = { water: 0, exercise: 0, meditation: 0 }
    const weekDates = lastNDates(7)
    const series = { water: {}, exercise: {}, meditation: {} }
    const totals = { water: 0, exercise: 0, meditation: 0 }
    const typeCounts = { water: 0, exercise: 0, meditation: 0 }
    weekDates.forEach(d => {
        series.water[d] = 0
        series.exercise[d] = 0
        series.meditation[d] = 0
    })
    for (const l of logs) {
        const day = toISODate(l.date)
        const amountValue = Number(l.amount || 0)
        const minutesValue = Number(l.minutes || 0)
        if (day === todayISO) {
            if (l.type === 'water') today.water += Number(l.amount || 0)
            if (l.type === 'exercise') today.exercise += Number(l.minutes || 0)
            if (l.type === 'meditation') today.meditation += Number(l.minutes || 0)
        }
        if (series.water[day] !== undefined) {
            if (l.type === 'water') series.water[day] += Number(l.amount || 0)
            if (l.type === 'exercise') series.exercise[day] += Number(l.minutes || 0)
            if (l.type === 'meditation') series.meditation[day] += Number(l.minutes || 0)
        }
        if (l.type === 'water') { totals.water += amountValue; typeCounts.water += 1 }
        if (l.type === 'exercise') { totals.exercise += minutesValue; typeCounts.exercise += 1 }
        if (l.type === 'meditation') { totals.meditation += minutesValue; typeCounts.meditation += 1 }
    }
    const metDays = new Set()
    for (const d of weekDates) {
        const waterMet = series.water[d] >= safeGoals.waterGlasses
        const exMet = series.exercise[d] >= safeGoals.exerciseMinutes
        const medMet = series.meditation[d] >= safeGoals.meditationMinutes
        if (waterMet && exMet && medMet) metDays.add(d)
    }
    const weeklyCompletion = {
        water: completionRate(series.water, weekDates, safeGoals.waterGlasses),
        exercise: completionRate(series.exercise, weekDates, safeGoals.exerciseMinutes),
        meditation: completionRate(series.meditation, weekDates, safeGoals.meditationMinutes),
    }
    return { today, weekDates, series, metDays, totals, typeCounts, weeklyCompletion, goals: safeGoals }
}

function completionRate(series, weekDates, target) {
    if (!target) return 0
    const total = weekDates.reduce((sum, day) => sum + Number(series[day] || 0), 0)
    return Math.min(100, Math.round((total / (weekDates.length * target)) * 100))
}

export function DataProvider({ children }) {
    const { user } = useAuth()
    const userId = user?.id
    const [goals, setGoals] = useState(loadGoals(userId))
    const [logs, setLogs] = useState(loadLogs(userId))

    useEffect(() => { setGoals(loadGoals(userId)); setLogs(loadLogs(userId)) }, [userId])
    useEffect(() => { saveGoals(goals, userId) }, [goals, userId])
    useEffect(() => { saveLogs(logs, userId) }, [logs, userId])

    function addLog(entry) {
        setLogs(prev => [{ id: crypto.randomUUID(), ...entry }, ...prev])
    }

    function deleteLog(id) {
        setLogs(prev => prev.filter(l => l.id !== id))
    }

    function updateGoals(next) {
        setGoals(next)
    }

    const clearLogs = useCallback(() => setLogs([]), [])

    const aggregates = useMemo(() => aggregateLogs(logs, goals), [logs, goals])

    const value = useMemo(() => ({ goals, logs, addLog, deleteLog, updateGoals, aggregates, clearLogs }), [goals, logs, aggregates, clearLogs])

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
    return useContext(DataContext)
}


