import "./App.css";
import Sidebar from "./components/sidebar";
import { Outlet } from "react-router";


function App() {
  return (
    <div className='App' style={{ display: 'flex' }}>
      
      <Sidebar />

      <main style={{ flexGrow: 1}}>
        <Outlet />
      </main>
    </div>
  );
}

export default App;