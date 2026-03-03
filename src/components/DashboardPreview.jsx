import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { HiOutlineDatabase, HiOutlineChip, HiOutlineChartSquareBar, HiOutlineCog, HiChevronDown, HiCheck, HiRefresh } from 'react-icons/hi';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const DashboardPreview = () => {
    const [activeTab, setActiveTab] = React.useState('Dashboard');
    const [timeRange, setTimeRange] = React.useState('Last 30 Days');
    const [isTimeRangeOpen, setIsTimeRangeOpen] = React.useState(false);
    const [isNewAgentModalOpen, setIsNewAgentModalOpen] = React.useState(false);
    const [isSimulatingAgent, setIsSimulatingAgent] = React.useState(false);
    const [agentCreated, setAgentCreated] = React.useState(false);

    const handleNewAgent = () => {
        setIsNewAgentModalOpen(true);
        setAgentCreated(false);
    };

    const simulateCreation = () => {
        setIsSimulatingAgent(true);
        setTimeout(() => {
            setIsSimulatingAgent(false);
            setAgentCreated(true);
            setTimeout(() => setIsNewAgentModalOpen(false), 2000);
        }, 1500);
    };

    const timeRanges = ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'All Time'];

    const viewData = {
        Dashboard: {
            title: 'Project Overview',
            stats: [
                { label: 'Revenue', value: timeRange === 'Last 7 Days' ? '$12,431' : timeRange === 'Last 90 Days' ? '$142,231' : '$45,231', trend: '+12.5% vs last week' },
                { label: 'Automations', value: timeRange === 'Last 7 Days' ? '310' : timeRange === 'Last 90 Days' ? '4,840' : '1,240', trend: '+5.2% vs last week' },
                { label: 'AI Savings', value: timeRange === 'Last 7 Days' ? '92 hrs' : timeRange === 'Last 90 Days' ? '1,520 hrs' : '420 hrs', trend: '+18.4% vs last week' },
                { label: 'Costs', value: timeRange === 'Last 7 Days' ? '$304' : timeRange === 'Last 90 Days' ? '$4,204' : '$1,204', trend: '-2.4% vs last week' },
            ],
            chartLabel: 'Automated Efficiency Growth (Live)'
        },
        Automation: {
            title: 'Automation Engine',
            stats: [
                { label: 'Active Flows', value: '84', trend: '+12 new' },
                { label: 'Success Rate', value: '99.9%', trend: '+0.2% improvement' },
                { label: 'Time Saved', value: '2.4k hrs', trend: '+150h today' },
                { label: 'Queue', value: '12', trend: 'Under control' },
            ],
            chartLabel: 'Workflow Execution Volume'
        },
        Analytics: {
            title: 'Data Intelligence',
            stats: [
                { label: 'Data Points', value: '8.4M', trend: '+1.2M today' },
                { label: 'AI Accuracy', value: '98.2%', trend: '+0.5% vs avg' },
                { label: 'Insights', value: '156', trend: '12 critical' },
                { label: 'Latency', value: '42ms', trend: '-5ms vs yesterday' },
            ],
            chartLabel: 'AI Prediction Confidence'
        },
        Settings: {
            title: 'System Configuration',
            stats: [
                { label: 'API Health', value: 'Optimal', trend: 'All systems go' },
                { label: 'Rate Limit', value: '25%', trend: '75% available' },
                { label: 'Storage', value: '1.2TB', trend: 'Scale-ready' },
                { label: 'Nodes', value: '128', trend: 'Active' },
            ],
            chartLabel: 'System Resource Allocation'
        }
    };

    const currentView = viewData[activeTab];

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#fff',
                bodyColor: '#94a3b8',
                borderColor: 'rgba(255,255,255,0.1)',
                borderWidth: 1,
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: '#64748b', font: { size: 10 } },
            },
            y: {
                min: 0,
                max: 100,
                grid: { color: 'rgba(255,255,255,0.05)' },
                ticks: { color: '#64748b', font: { size: 10 } },
            },
        },
    };

    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        datasets: [
            {
                label: currentView.chartLabel,
                data: activeTab === 'Dashboard' ? [45, 52, 48, 70, 65, 85, 78, 92] :
                    activeTab === 'Automation' ? [60, 65, 72, 68, 80, 85, 90, 95] :
                        activeTab === 'Analytics' ? [30, 45, 55, 60, 58, 70, 75, 82] :
                            [50, 50, 52, 51, 55, 54, 58, 60],
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                borderRadius: 4,
                hoverBackgroundColor: 'rgba(59, 130, 246, 1)',
            },
        ],
    };

    return (
        <section id="dashboard" className="section-padding bg-slate-950">
            <div className="max-w-[1400px] mx-auto px-6 md:px-16">
                <div className="glass overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row h-auto md:h-[700px] relative">
                    {/* Simulated New Agent Modal */}
                    <AnimatePresence>
                        {isNewAgentModalOpen && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4"
                            >
                                <motion.div
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.9, opacity: 0 }}
                                    className="glass p-8 max-w-sm w-full text-center space-y-6"
                                >
                                    {agentCreated ? (
                                        <>
                                            <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <HiCheck size={32} />
                                            </div>
                                            <h4 className="text-xl font-bold text-white">Agent Deployed!</h4>
                                            <p className="text-gray-400 text-sm">Your new AI productivity agent is now active and monitoring workflows.</p>
                                        </>
                                    ) : isSimulatingAgent ? (
                                        <>
                                            <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin">
                                                <HiRefresh size={32} />
                                            </div>
                                            <h4 className="text-xl font-bold text-white">Provisioning Agent...</h4>
                                            <p className="text-gray-400 text-sm">Allocating secure neural dedicated compute nodes for your workspace.</p>
                                        </>
                                    ) : (
                                        <>
                                            <h4 className="text-xl font-bold text-white">New AI Agent</h4>
                                            <p className="text-gray-400 text-sm">Create a specialized agent for your custom workflow automation.</p>
                                            <input type="text" placeholder="Agent Name (e.g. Sales Optimizer)" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500/50" />
                                            <div className="flex gap-3">
                                                <button onClick={() => setIsNewAgentModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl border border-white/10 text-white text-sm font-bold hover:bg-white/5 transition-all">Cancel</button>
                                                <button onClick={simulateCreation} className="flex-1 px-4 py-3 rounded-xl bg-blue-500 text-white text-sm font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20">Deploy Agent</button>
                                            </div>
                                        </>
                                    )}
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Sidebar */}
                    <div className="w-full md:w-64 bg-slate-950/50 border-r border-white/5 p-8 flex flex-col gap-10">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                                <div className="w-4 h-4 bg-white rounded-full"></div>
                            </div>
                            <span className="font-bold text-white tracking-tight">FlowSync</span>
                        </div>

                        <nav className="flex flex-col gap-1.5">
                            {[
                                { icon: <HiOutlineDatabase />, label: 'Dashboard' },
                                { icon: <HiOutlineChip />, label: 'Automation' },
                                { icon: <HiOutlineChartSquareBar />, label: 'Analytics' },
                                { icon: <HiOutlineCog />, label: 'Settings' },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    onClick={() => setActiveTab(item.label)}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${activeTab === item.label ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.1)]' : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'
                                        }`}
                                >
                                    <span className="text-xl">{item.icon}</span>
                                    {item.label}
                                </div>
                            ))}
                        </nav>
                    </div>

                    {/* Main Analytics Area */}
                    <div className="flex-1 p-6 md:p-10 flex flex-col gap-8 md:gap-10 bg-slate-900/40 overflow-y-auto">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-0">
                            <motion.h3
                                key={currentView.title}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-2xl md:text-3xl font-bold text-white tracking-tight"
                            >
                                {currentView.title}
                            </motion.h3>
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div
                                        onClick={() => setIsTimeRangeOpen(!isTimeRangeOpen)}
                                        className="bg-white/5 px-4 py-2 rounded-lg border border-white/10 text-xs font-semibold text-gray-400 hover:text-white hover:border-white/20 transition-all cursor-pointer flex items-center gap-2 group"
                                    >
                                        {timeRange}
                                        <HiChevronDown className={`transition-transform duration-300 ${isTimeRangeOpen ? 'rotate-180' : ''}`} />
                                    </div>
                                    <AnimatePresence>
                                        {isTimeRangeOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                className="absolute top-full right-0 mt-2 w-40 glass border border-white/10 py-2 z-10 shadow-xl"
                                            >
                                                {timeRanges.map(range => (
                                                    <div
                                                        key={range}
                                                        onClick={() => {
                                                            setTimeRange(range);
                                                            setIsTimeRangeOpen(false);
                                                        }}
                                                        className={`px-4 py-2 text-xs font-medium cursor-pointer transition-colors ${timeRange === range ? 'text-blue-400 bg-blue-500/5' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                                                    >
                                                        {range}
                                                    </div>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                                <button onClick={handleNewAgent} className="bg-blue-500 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer whitespace-nowrap">
                                    + New Agent
                                </button>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            {currentView.stats.map((stat, idx) => (
                                <motion.div
                                    key={stat.label + activeTab}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="glass p-6 border-white/5 hover:border-white/10 transition-colors group cursor-pointer"
                                >
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.1em] group-hover:text-gray-400 transition-colors">{stat.label}</p>
                                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                                    <p className={`text-[10px] mt-2 font-semibold ${stat.trend.includes('+') || stat.trend.includes('Optimal') ? 'text-green-400' : stat.trend.includes('Waiting') ? 'text-yellow-400' : 'text-gray-400'}`}>
                                        {stat.trend}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Chart Area */}
                        <div className="flex-1 bg-slate-950/40 rounded-2xl border border-white/5 p-8 relative min-h-[350px]">
                            <div className="absolute top-6 left-8 flex items-center gap-3">
                                <motion.span
                                    key={currentView.chartLabel}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-xs font-bold text-gray-500 tracking-wider"
                                >
                                    {currentView.chartLabel}
                                </motion.span>
                                <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-green-500/20 text-green-400 text-[9px] font-black uppercase tracking-widest">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                    Live
                                </div>
                            </div>
                            <div className="w-full h-full pt-10">
                                <Bar options={chartOptions} data={chartData} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DashboardPreview;
