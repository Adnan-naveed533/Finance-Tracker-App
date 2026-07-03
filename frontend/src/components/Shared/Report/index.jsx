import { Card, DatePicker, Divider, Button } from "antd";
import {
    ArrowUpOutlined, ArrowDownOutlined,
    BankOutlined, SwapOutlined, DownloadOutlined
} from "@ant-design/icons";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";
import { useState, useEffect, useRef } from "react";
import http from "../../../utils/http.js";
import Loader from "../Loader.jsx";

// Nayi library import ki hai
import { useReactToPrint } from "react-to-print"; 

const { RangePicker } = DatePicker;
const PIE_COLORS = ["#22c55e", "#f97316"];

const Report = () => {
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(false);
    const [dates, setDates] = useState([]);
    
    const reportRef = useRef(); 

    const fetchReport = async (start = "", end = "") => {
        try {
            setLoading(true);
            const { data } = await http.get("/api/dashboard/detailed-report", {
                params: { startDate: start, endDate: end }
            });
            setReport(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReport();
    }, []);

    const handleFilter = () => {
        if (dates.length === 2) {
            fetchReport(
                dates[0].format("YYYY-MM-DD"),
                dates[1].format("YYYY-MM-DD")
            );
        }
    };

    const handleReset = () => {
        setDates([]);
        fetchReport();
    };

    // react-to-print ka function (Ye direct print/save as PDF dialog open karega)
    const handleDownloadPDF = useReactToPrint({
        contentRef: reportRef,
        documentTitle: "Financial_Report",
        onAfterPrint: () => console.log("PDF Saved/Printed Successfully!"),
    });

    if (!report) return <Loader />;

    const { summary, monthlyData, paymentData, pieData } = report;

    return (
        <div className="p-2">
            {/* Date Filter & Action Buttons */}
            <Card className="shadow mb-4">
                <div className="flex flex-wrap gap-3 items-center justify-between">
                    <div className="flex flex-wrap gap-3 items-center">
                        <RangePicker
                            onChange={(vals) => setDates(vals || [])}
                            value={dates}
                        />
                        <Button
                            type="primary"
                            className="!bg-[#FF735C] !border-none"
                            onClick={handleFilter}
                            loading={loading}
                        >
                            Filter
                        </Button>
                        <Button onClick={handleReset}>Reset</Button>
                    </div>

                    {/* PDF Download Button */}
                    <Button 
                        type="primary" 
                        icon={<DownloadOutlined />} 
                        onClick={handleDownloadPDF}
                        className="bg-blue-600"
                    >
                        Save as PDF
                    </Button>
                </div>
            </Card>

            {/* Is div ko ref diya hai */}
            <div ref={reportRef} className="bg-white p-4">
                {/* Summary Cards */}
                <div className="grid md:grid-cols-4 gap-4 mb-4">
                    <Card className="shadow">
                        <div className="flex justify-around items-center">
                            <div className="flex items-center flex-col gap-y-2">
                                <Button type="primary" icon={<SwapOutlined />}
                                    size="large" shape="circle" className="!bg-rose-600" />
                                <h1 className="text-lg font-semibold text-rose-600">Transaction</h1>
                            </div>
                            <Divider type="vertical" className="h-24" />
                            <div>
                                <h1 className="text-2xl font-bold text-rose-400">
                                    {summary.totalTransaction}
                                </h1>
                                <p className="text-zinc-400">Total</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="shadow">
                        <div className="flex justify-around items-center">
                            <div className="flex items-center flex-col gap-y-2">
                                <Button type="primary" icon={<ArrowUpOutlined />}
                                    size="large" shape="circle" className="!bg-green-600" />
                                <h1 className="text-lg font-semibold text-green-600">Credit</h1>
                            </div>
                            <Divider type="vertical" className="h-24" />
                            <div>
                                <h1 className="text-2xl font-bold text-green-400">
                                    {summary.totalCredit}
                                </h1>
                                <p className="text-zinc-400">Total</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="shadow">
                        <div className="flex justify-around items-center">
                            <div className="flex items-center flex-col gap-y-2">
                                <Button type="primary" icon={<ArrowDownOutlined />}
                                    size="large" shape="circle" className="!bg-orange-600" />
                                <h1 className="text-lg font-semibold text-orange-600">Debit</h1>
                            </div>
                            <Divider type="vertical" className="h-24" />
                            <div>
                                <h1 className="text-2xl font-bold text-orange-400">
                                    {summary.totalDebit}
                                </h1>
                                <p className="text-zinc-400">Total</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="shadow">
                        <div className="flex justify-around items-center">
                            <div className="flex items-center flex-col gap-y-2">
                                <Button type="primary" icon={<BankOutlined />}
                                    size="large" shape="circle" className="!bg-indigo-600" />
                                <h1 className="text-lg font-semibold text-indigo-600">Balance</h1>
                            </div>
                            <Divider type="vertical" className="h-24" />
                            <div>
                                <h1 className="text-2xl font-bold text-indigo-400">
                                    {summary.balance}
                                </h1>
                                <p className="text-zinc-400">Total</p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Charts Row */}
                <div className="grid md:grid-cols-2 gap-4">
                    {/* Monthly Bar Chart */}
                    <Card className="shadow" title="📊 Monthly Credit vs Debit">
                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="credit" fill="#22c55e" name="Credit" />
                                <Bar dataKey="debit" fill="#f97316" name="Debit" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>

                    {/* Pie Chart */}
                    <Card className="shadow" title="🍩 Credit vs Debit Split">
                        <ResponsiveContainer width="100%" height={280}>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={70}
                                    outerRadius={110}
                                    dataKey="value"
                                    label={({ name, percent }) =>
                                        `${name} ${(percent * 100).toFixed(0)}%`
                                    }
                                >
                                    {pieData.map((_, index) => (
                                        <Cell key={index} fill={PIE_COLORS[index]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </Card>

                    {/* Payment Method Chart */}
                    <Card className="shadow md:col-span-2" title="💳 Payment Method Breakdown">
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={paymentData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis type="number" />
                                <YAxis dataKey="name" type="category" />
                                <Tooltip />
                                <Bar dataKey="value" fill="#818cf8" name="Amount" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Report;