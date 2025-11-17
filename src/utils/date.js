export function toISODate(d = new Date()) {
    const dt = new Date(d)
    dt.setHours(0, 0, 0, 0)
    return dt.toISOString().slice(0, 10)
}

export function lastNDates(n = 7, endDate = new Date()) {
    const end = new Date(endDate)
    end.setHours(0, 0, 0, 0)
    const days = []
    for (let i = n - 1; i >= 0; i--) {
        const d = new Date(end)
        d.setDate(end.getDate() - i)
        days.push(toISODate(d))
    }
    return days
}

export function weekdayLabels(dates) {
    return dates.map(d => new Date(d).toLocaleDateString(undefined, { weekday: 'short' }))
}

export function isSameDay(a, b) {
    return toISODate(a) === toISODate(b)
}

export function calcStreak(daysAchieved) {
    // daysAchieved is Set of ISO dates where goal met
    let streak = 0
    let cursor = new Date()
    while (true) {
        const iso = toISODate(cursor)
        if (daysAchieved.has(iso)) {
            streak += 1
            cursor.setDate(cursor.getDate() - 1)
        } else {
            break
        }
    }
    return streak
}


