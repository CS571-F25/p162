import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function ProgressChart({ labels = [], data = [], label = 'Progress' }) {
    const dataset = {
        labels,
        datasets: [
            {
                label,
                data,
                fill: false,
                borderColor: '#0d6efd',
                backgroundColor: '#0d6efd',
                tension: 0.2,
            },
        ],
    }
    const options = {
        plugins: { legend: { display: true } },
        responsive: true,
        maintainAspectRatio: false,
    }
    return <div style={{ height: 260 }} role="img" aria-label={`${label} line chart`}>
        <Line data={dataset} options={options} />
    </div>
}


