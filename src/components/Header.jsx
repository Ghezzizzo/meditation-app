function Header({ left, right }) {
  return (
    <header className="flex items-center px-6 py-4">
      <div>{left}</div>
      <div className="ml-auto">{right}</div>
    </header>
  );
}

export default Header;
