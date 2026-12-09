import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { routes } from "./routes/routes";
import Header from "./components/Header";
import { LanguageProvider } from "./i18n/lang";
import LanguageToggle from "./components/LanguageToggle";

function App() {
  return (
    <Router>
      <LanguageProvider>
        <Header />
        <Routes>
          {routes.map(({ path, Component }, index) => (
            <Route key={index} path={path} element={<Component />} />
          ))}
        </Routes>
        <LanguageToggle className="fixed bottom-5 end-5 z-50 md:hidden" />
      </LanguageProvider>
    </Router>
  );
}

export default App;
