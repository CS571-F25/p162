import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadTheme, saveTheme } from '../utils/storage';

const ThemeContext = createContext({ theme: 'light', setTheme: () => {} })

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(loadTheme())
    useEffect(() => {
        document.body.dataset.bsTheme = theme === 'dark' ? 'dark' : 'light'
        saveTheme(theme)
    }, [theme])
    const value = useMemo(() => ({ theme, setTheme }), [theme])
    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
    return useContext(ThemeContext)
}


