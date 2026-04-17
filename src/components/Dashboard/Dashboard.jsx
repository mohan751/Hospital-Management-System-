import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import "./Dashboard.css";
import StatCard from "../StatsCard/StatsCard";


function Dashboard() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Header />
        <StatCard />
      </div>
    </div>

  );
}

export default Dashboard;