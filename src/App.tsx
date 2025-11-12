import "./App.css";
import AppRoutes from "./routes/approutes";
import { ToastProvider } from "./context/toast/toast-context";

function App() {

  return (
    <ToastProvider>
      <AppRoutes />
    </ToastProvider>
  );
}

export default App;
