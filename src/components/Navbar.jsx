import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = ({ onSearch, onTypeFilter, onParkingFilter }) => {
  const { user, logout } = useContext(AuthContext);
  const searchRef = useRef(null);

  const [searchText, setSearchText] = useState("");

  // Auto focus on search input
  useEffect(() => {
    searchRef.current.focus();
  }, []);

  // Handle search
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);
    onSearch(value);
  };

  return (
    <nav style={styles.nav}>
      <h3>🍽 Restaurant App</h3>

      {/* Search */}
      <input
        ref={searchRef}
        type="text"
        placeholder="Search by name or address"
        value={searchText}
        onChange={handleSearch}
        style={styles.input}
      />

      {/* Type Filter */}
      <select onChange={(e) => onTypeFilter(e.target.value)}>
        <option value="">All Types</option>
        <option value="Rajasthani">Rajasthani</option>
        <option value="Gujarati">Gujarati</option>
        <option value="Mughlai">Mughlai</option>
        <option value="Jain">Jain</option>
        <option value="Thai">Thai</option>
        <option value="North Indian">North Indian</option>
        <option value="South Indian">South Indian</option>
      </select>

      {/* Parking Filter */}
      <select onChange={(e) => onParkingFilter(e.target.value)}>
        <option value="">All Parking</option>
        <option value="true">Parking Available</option>
        <option value="false">No Parking</option>
      </select>

      {/* Role */}
      <span style={{ marginLeft: "10px" }}>
        Role: <b>{user?.role}</b>
      </span>

      {/* Logout */}
      <button onClick={logout} style={styles.btn}>
        Logout
      </button>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    gap: "10px",
    padding: "10px",
    alignItems: "center",
    borderBottom: "1px solid #ccc"
  },
  input: {
    padding: "5px"
  },
  btn: {
    padding: "5px 10px",
    cursor: "pointer"
  }
};

export default Navbar;
