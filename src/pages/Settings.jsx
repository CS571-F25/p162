import ThemeToggle from '../components/ThemeToggle';

export default function Settings() {
    return <div>
        <h1 className="page-header">Settings</h1>
        <section aria-labelledby="theme-heading" className="mt-3 page-section">
            <h2 id="theme-heading">Theme</h2>
            <ThemeToggle />
        </section>
    </div>
}


