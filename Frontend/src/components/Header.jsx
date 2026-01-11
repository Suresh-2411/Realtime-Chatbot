import ThemeToggle from "./ThemeToggle";

const Header = () => {
  return (
    <nav className="navbar navbar-dark bg-primary px-3">
      <span className="navbar-brand fw-bold">
        🤖 MERN AI Chatbot
      </span>
      <ThemeToggle />
    </nav>
  );
};

export default Header;
