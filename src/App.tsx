import "./App.css";
import Sidebar from "./components/Sidebar";
import { Outlet } from "react-router";


function App() {
  return (
    <div className="flex w-full h-full bg-slate-950 text-slate-100 overflow-hidden">
      
      <Sidebar />

      <main className="flex-1 h-full overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default App;