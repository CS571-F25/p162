import { Button, ButtonGroup } from 'react-bootstrap';
import { useData } from '../context/DataContext';

export default function DataTools() {
    const { logs } = useData()
    function exportCSV() {
        const headers = ['id','type','amount','minutes','date']
        const rows = logs.map(l => [l.id, l.type, l.amount ?? '', l.minutes ?? '', l.date])
        const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'fitflow_logs.csv'
        a.click()
        URL.revokeObjectURL(url)
    }
    function resetAll() {
        if (!confirm('This will delete all logs. Continue?')) return
        localStorage.removeItem('fitflow_logs')
        window.location.reload()
    }
    return <div className="my-3" role="region" aria-label="Data tools">
        <ButtonGroup>
            <Button variant="outline-secondary" onClick={exportCSV} aria-label="Export data as CSV">Export CSV</Button>
            <Button variant="outline-danger" onClick={resetAll} aria-label="Reset all data">Reset</Button>
        </ButtonGroup>
    </div>
}


