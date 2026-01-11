import Header from "./components/Header";
import ChatBox from "./components/ChatBox";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <Header />
      <div className="container mt-4">
        <ChatBox />
      </div>
    </ThemeProvider>
  );
}

export default App;
