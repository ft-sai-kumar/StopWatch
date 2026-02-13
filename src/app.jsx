import { StopwatchProvider } from "./context/StopwatchContext";
import StopwatchPage from "./pages/StopwatchPage";

function App() {
  return (
    <StopwatchProvider>
      <StopwatchPage />
    </StopwatchProvider>
  );
}

export default App;
