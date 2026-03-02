"use client";
import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Sector,
  Label,
} from "recharts";

// Custom Tooltip to match Obsidian Theme
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-background/95 p-3 shadow-xl backdrop-blur-md">
        <p className="text-xs font-bold text-muted-foreground mb-1 uppercase tracking-tighter">
          {label}
        </p>
        <p className="text-sm font-semibold">
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export function NetWorthChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
            {/* IMPORTANT: We use the variable name directly. 
               The 'hsl()' part is already handled by your @theme logic 
            */}
            <stop
              offset="5%"
              stopColor="var(--color-primary)"
              stopOpacity={0.4}
            />
            <stop
              offset="95%"
              stopColor="var(--color-primary)"
              stopOpacity={0}
            />
          </linearGradient>
        </defs>

        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="var(--color-border)"
          strokeOpacity={0.2}
        />

        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }}
          dy={10}
        />

        {/* Changed domain to 'auto' to ensure the line isn't cut off */}
        <YAxis hide domain={["auto", "auto"]} />

        <Tooltip content={<CustomTooltip />} />

        <Area
          type="monotone"
          dataKey="value"
          stroke="var(--color-primary)"
          strokeWidth={3} // Made it thicker so it pops
          fillOpacity={1}
          fill="url(#colorNet)"
          animationDuration={1500}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// This creates the "pop-out" effect on hover
const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } =
    props;

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius - 2}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        className="drop-shadow-md"
      />
    </g>
  );
};

export function SpendingPieChart({ data }: { data: any[] }) {
  return (
    <div className="flex h-full w-full flex-col sm:flex-row items-center justify-center gap-8">
      <div className="relative h-55 w-55">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={90}
              paddingAngle={5}
              stroke="none"
              // We remove activeIndex and activeShape entirely to stop the TS error
              isAnimationActive={true}
              animationBegin={0}
              animationDuration={1200}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.fill}
                  // This is the trick: use CSS for the hover "pop"
                  className="outline-none cursor-pointer transition-opacity hover:opacity-80"
                />
              ))}
              <Label
                position="center"
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-2xl font-bold"
                        >
                          100%
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 20}
                          className="fill-muted-foreground text-[10px] uppercase tracking-widest font-semibold"
                        >
                          ASSETS
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
              }}
              itemStyle={{
                color: "hsl(var(--foreground))",
                fontSize: "12px",
                fontWeight: "500",
              }}
              // This ensures the tooltip doesn't get cut off by the container
              cursor={{ fill: "transparent" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Modern Side Legend */}
      <div className="flex flex-col gap-3 min-w-35">
        {data.map((item) => (
          <div
            key={item.name}
            className="group flex items-center justify-between gap-4 transition-all duration-300"
          >
            <div className="flex items-center gap-2">
              <div
                className="h-2 w-2 rounded-full transition-transform group-hover:scale-150"
                style={{ backgroundColor: item.fill }}
              />
              <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground">
                {item.name}
              </span>
            </div>
            <span className="text-xs font-bold">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
