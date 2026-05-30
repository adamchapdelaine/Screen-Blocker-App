import { Link } from 'react-router-dom';

const Sidebar = () => {
    return (
        <nav className="Sidebar">
            <h3>Sidebar</h3><br></br>

            <Link to="/">Dashboard</Link>

            <Link to="/Blocker">Blocker</Link>

        </nav>
    );
};

export default Sidebar;

