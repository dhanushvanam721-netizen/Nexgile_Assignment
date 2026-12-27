import {
  ArrowUpRight,
  Activity,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { stats, productionData, qualityData, projects } from "../data/mockData";

import StatCard from "../components/StatCard";
import DataTable from "../components/DataTable";

const colors = ["#2563eb", "#f59e0b", "#ef4444"];

export default function Dashboard({
  search,
  role,
  onOpenModule,
}) {
  const filteredProjects = projects.filter((project) =>
    Object.values(project).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">OVERVIEW</div>

          <h2>Manufacturing Dashboard</h2>

          <p>
            Welcome back! Here's what's happening across your
            manufacturing operations.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => onOpenModule("projects")}
        >
          + New Project
        </button>
      </div>

      <div className="welcome-banner">
        <div>
          <span className="banner-label">
            FACTORYIQ INTELLIGENCE
          </span>

          <h3>Manufacturing Excellence Starts Here.</h3>

          <p>
            One connected workspace for projects, production,
            quality and supply chain operations.
          </p>

          <button onClick={() => onOpenModule("production")}>
            Explore production
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="banner-graphic">
          <div className="graphic-circle circle-one"></div>
          <div className="graphic-circle circle-two"></div>
          <Activity size={75} strokeWidth={1.1} />
        </div>
      </div>

      <div className="section-heading">
        <div>
          <h3>Key Performance Indicators</h3>
          <p>Manufacturing operational performance overview</p>
        </div>

        <span className="live-indicator">
          <span></span>
          Demo data
        </span>
      </div>

      <div className="stats-grid">
        {stats.map((item) => (
          <StatCard item={item} key={item.title} />
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>Production Performance</h3>
              <p>Planned vs actual production units</p>
            </div>

            <button className="more-button">
              Last 7 days
            </button>
          </div>

          <div className="chart-legend">
            <span>
              <i className="legend-blue"></i>
              Planned
            </span>

            <span>
              <i className="legend-green"></i>
              Actual
            </span>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={productionData}
                margin={{
                  top: 15,
                  right: 5,
                  left: -20,
                  bottom: 0,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8290a3", fontSize: 12 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8290a3", fontSize: 12 }}
                />

                <Tooltip />

                <Bar
                  dataKey="planned"
                  fill="#bfdbfe"
                  radius={[4, 4, 0, 0]}
                  name="Planned"
                />

                <Bar
                  dataKey="actual"
                  fill="#2563eb"
                  radius={[4, 4, 0, 0]}
                  name="Actual"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <h3>Quality Overview</h3>
              <p>Production inspection results</p>
            </div>
          </div>

          <div className="pie-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={qualityData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={4}
                >
                  {qualityData.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={colors[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pie-center">
              <strong>98.4%</strong>
              <span>Quality Rate</span>
            </div>
          </div>

          <div className="quality-legend">
            {qualityData.map((item, index) => (
              <div key={item.name}>
                <span>
                  <i style={{ background: colors[index] }}></i>
                  {item.name}
                </span>

                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="panel project-panel">
        <div className="panel-header">
          <div>
            <h3>Active Programs & Projects</h3>
            <p>Monitor ongoing manufacturing projects</p>
          </div>

          <button
            className="text-button"
            onClick={() => onOpenModule("projects")}
          >
            View all <ArrowUpRight size={15} />
          </button>
        </div>

        <DataTable
          records={filteredProjects}
          columns={[
            "id",
            "name",
            "stage",
            "owner",
            "progress",
            "status",
            "due",
          ]}
          labels={[
            "Project ID",
            "Project Name",
            "Stage",
            "Owner",
            "Progress",
            "Status",
            "Due Date",
          ]}
        />
      </div>

      <div className="bottom-info">
        <div>
          <Activity size={16} />
          <span>Manufacturing overview available</span>
        </div>

        <span>Signed in as {role}</span>
      </div>
    </>
  );
}