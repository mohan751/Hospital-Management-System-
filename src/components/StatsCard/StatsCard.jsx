import React from "react";
import "./StatsCard.css";
import { Chart, useChart } from "@chakra-ui/charts"
import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis, Pie, PieChart, Sector, Legend } from "recharts"


function StatCard (){

  const barchart = useChart({
    data: [
      { earn: 63000, month: "June" },
      { earn: 72000, month: "July" },
      { earn: 85000, month: "August" },
      { earn: 79000, month: "September" },
      { earn: 90000, month: "October" },
      { earn: 95000, month: "November" },
      { earn: 88000, month: "December" },
    ],
    series: [{ name: "earn", color: "teal.solid" }],
  })

  const piechart = useChart({
    data: [
      { name: "Completed", value: 120, color: "blue.solid" },
      { name: "Pending", value: 50, color: "orange.solid" },
      { name: "Cancelled", value: 20, color: "teal.solid" },
    ],
  })  

  return (
    <div className="statscard">

      <div className="cards">
        <div className="card purple">
          <h4>Appointments</h4>
          <h2>650</h2>
        </div>

        <div className="card orange">
          <h4>Operations</h4>
          <h2>54</h2>
        </div>

        <div className="card green">
          <h4>New Patients</h4>
          <h2>129</h2>
        </div>

        <div className="card blue">
          <h4>Earnings</h4>
          <h2>$7,20,125</h2>
        </div>
      </div>

     
    <div className="Charts">

         {/* {barchard} */}

      <div className="barchart">
        <h1>Revenue</h1> <br/>

        <Chart.Root maxH="sm" chart={barchart}>
            <BarChart data={barchart.data} responsive>
            <CartesianGrid stroke={barchart.color("border.muted")} vertical={false} />
        <XAxis
          axisLine={false}
          tickLine={false}
          dataKey={barchart.key("month")}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tickFormatter={barchart.formatNumber({
            style: "currency",
            currency: "USD",
            notation: "compact",
          })}
        />
        <Tooltip
          cursor={{ fill: barchart.color("bg.muted") }}
          animationDuration={0}
          content={<Chart.Tooltip />}
        />
        {barchart.series.map((item) => (
          <Bar
            isAnimationActive={false}
            key={item.name}
            dataKey={barchart.key(item.name)}
            fill={barchart.color(item.color)}
          />
        ))}
          </BarChart>
        </Chart.Root>

      </div>

      {/* {piechart} */}

    <div className="piechart">
     <h1>Appoinments status</h1> <br/>
     
    <Chart.Root boxSize="200px" mx="auto" chart={piechart}>
      <PieChart responsive>
        <Legend content={<Chart.Legend />} />
        <Pie
          isAnimationActive={false}
          data={piechart.data}
          dataKey={piechart.key("value")}
          nameKey="name"
          shape={(props) => (
            <Sector {...props} fill={piechart.color(props.payload.color)} />
          )}
        />
      </PieChart>
    </Chart.Root>

    </div>

    </div>

    </div>
  );
}

export default StatCard;