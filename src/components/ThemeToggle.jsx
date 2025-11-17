import { Form } from 'react-bootstrap';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme()
    const isDark = theme === 'dark'
    return <Form.Check
        type="switch"
        id="theme-toggle"
        label="Dark mode"
        aria-label="Toggle dark mode"
        checked={isDark}
        onChange={() => setTheme(isDark ? 'light' : 'dark')}
    />
}


