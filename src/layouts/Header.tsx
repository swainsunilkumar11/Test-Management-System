const Header = () => {
  return (
    <header className="header">
      <div />

      <div className="header-right">
        <button className="bell">
          🔔
        </button>

        <div className="profile">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
          />

          <div>
            <div>Alex Wando</div>
            <small>Admin</small>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;