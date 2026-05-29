
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// Custom Tooltip
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white shadow-md rounded-md p-3 border border-gray-200">
        <p className="text-sm font-semibold text-indigo-600">{payload[0].payload.label}</p>
        <p className="text-xs text-gray-600">
          Amount: <span className="font-medium text-gray-900">₹{payload[0].payload.amount}</span>
        </p>
      </div>
    );
  }
  return null;
};

const CustomLineChart = ({
  data = [],
  lineColor = "#6366f1", // Indigo
  label = "Trend Overview",
  showTextAnchor = true,
  xKey = "label",
  yKey = "amount",
}) => {
  if (!Array.isArray(data) || data.length === 0) {
    return <div className="text-center py-6 text-gray-500">No data to display</div>;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey={yKey}
          stroke={lineColor}
          strokeWidth={2.5}
          dot={{ r: 5, strokeWidth: 2, fill: "white" }}
          activeDot={{ r: 8 }}
        />
        {showTextAnchor && (
          <text
            x="50%"
            y="50%"
            dy={-25}
            textAnchor="middle"
            fill="#666"
            fontSize="14px"
          >
            {label}
          </text>
        )}
      </LineChart>
    </ResponsiveContainer>
  );
};

export default CustomLineChart;
