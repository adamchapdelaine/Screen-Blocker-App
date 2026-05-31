import { Link } from 'react-router-dom';

const Sidebar = () => {
    return (
        <aside className="w-48 h-full bg-slate-900 border-r border-slate-800 flex flex-col p-6">
            <nav className="Sidebar h-fit min-h-80 overflow-visible">
                <section className="menu-section px-4">
                    <ul className="menu-items">
                        <li className="menu-item flex items-center px-4 py-3 rounded-lg transition-colors duration-200 hover:bg-slate-800">
                            <Link to="/">Dashboard</Link><br></br>
                        </li>
                        <li className="menu-item flex items-center px-4 py-3 rounded-lg transition-colors duration-200 hover:bg-slate-800">
                            <Link to="/Blocker">Blocker</Link>
                        </li>
                    </ul> 
                </section>
            </nav>
        </aside>
    );
};

export default Sidebar;

