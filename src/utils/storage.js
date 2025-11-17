const STORAGE_KEYS = {
    goals: 'fitflow_goals',
    logs: 'fitflow_logs',
    theme: 'fitflow_theme'
}

function withUser(key, userId) {
    return userId ? `${key}_${userId}` : key
}

export function loadGoals(userId) {
    const raw = localStorage.getItem(withUser(STORAGE_KEYS.goals, userId))
    return raw ? JSON.parse(raw) : { waterGlasses: 8, exerciseMinutes: 30, meditationMinutes: 10 }
}

export function saveGoals(goals, userId) {
    localStorage.setItem(withUser(STORAGE_KEYS.goals, userId), JSON.stringify(goals))
}

export function loadLogs(userId) {
    const raw = localStorage.getItem(withUser(STORAGE_KEYS.logs, userId))
    return raw ? JSON.parse(raw) : []
}

export function saveLogs(logs, userId) {
    localStorage.setItem(withUser(STORAGE_KEYS.logs, userId), JSON.stringify(logs))
}

export function loadTheme() {
    return localStorage.getItem(STORAGE_KEYS.theme) || 'light'
}

export function saveTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.theme, theme)
}


