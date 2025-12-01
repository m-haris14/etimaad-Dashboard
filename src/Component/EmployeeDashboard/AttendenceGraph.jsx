import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const AttendanceGraph = () => {
  const data = [
    { month: "Jan", percentage: 80 },
    { month: "Feb", percentage: 90 },
    { month: "Mar", percentage: 70 },
    { month: "Apr", percentage: 85 },
    { month: "May", percentage: 95 },
    { month: "Jun", percentage: 75 },
    { month: "Jul", percentage: 60 },
    { month: "Aug", percentage: 88 },
    { month: "Sep", percentage: 92 },
    { month: "Oct", percentage: 78 },
    { month: "Nov", percentage: 84 },
    { month: "Dec", percentage: 90 },
  ];

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart
          data={data}
          margin={{ top: 0, right: 30, left: 0, bottom: 20 }}
        >
          <defs>
            <linearGradient id="colorWave" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.6} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis domain={[0, 100]} />
          <Tooltip formatter={(value) => `${value}%`} />
          <Area
            type="monotone" // smooth wave
            dataKey="percentage"
            stroke="#3B82F6" // line color
            fillOpacity={1}
            fill="url(#colorWave)" // gradient fill
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttendanceGraph;
