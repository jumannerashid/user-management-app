export default function Header({ toggleSidebar }) {
  return (
    <header className="header">
      <button className="hamburger" onClick={toggleSidebar}>
        ☰
      </button>
      <h1>Admin Dashboard</h1>
    </header>
  );
}
