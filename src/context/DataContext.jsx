import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadGoals, saveGoals, loadLogs, saveLogs } from '../utils/storage';
import { lastNDates, toISODate } from '../utils/date';
import { useAuth } from './AuthContext';

const DataContext = createContext({ goals: null, logs: [], addLog: () => {}, deleteLog: () => {}, updateGoals: () => {}, aggregates: null })

function aggregateLogs(logs, goals) {
    const todayISO = toISODate(new Date())
    const today = { water: 0, exercise: 0, meditation: 0 }
    const weekDates = lastNDates(7)
    const series = { water: {}, exercise: {}, meditation: {} }
    weekDates.forEach(d => {
        series.water[d] = 0
        series.exercise[d] = 0
        series.meditation[d] = 0
    })
    for (const l of logs) {
        const day = toISODate(l.date)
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
    }
    const metDays = new Set()
    for (const d of weekDates) {
        const waterMet = series.water[d] >= goals.waterGlasses
        const exMet = series.exercise[d] >= goals.exerciseMinutes
        const medMet = series.meditation[d] >= goals.meditationMinutes
        if (waterMet && exMet && medMet) metDays.add(d)
    }
    return { today, weekDates, series, metDays }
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

    const aggregates = useMemo(() => aggregateLogs(logs, goals), [logs, goals])

    const value = useMemo(() => ({ goals, logs, addLog, deleteLog, updateGoals, aggregates }), [goals, logs, aggregates])

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
    return useContext(DataContext)
}


