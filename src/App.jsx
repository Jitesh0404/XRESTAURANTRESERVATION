import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Box, CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import SearchResultsPage from "./pages/SearchResultsPage.jsx";
import MyBookingsPage from "./pages/MyBookingsPage.jsx";
import "./App.css";
import "./Reference.css";

const theme = createTheme({
  palette: {
    primary: { main: "#2d9df4" },
    secondary: { main: "#1b3c74" },
    background: { default: "#edf3ff", paper: "#ffffff" },
    text: { primary: "#102851", secondary: "#78869a" },
  },
  typography: {
    fontFamily: '"Poppins", sans-serif',
    button: { fontWeight: 600, textTransform: "none" },
  },
  shape: { borderRadius: 10 },
});

function AppLayout() {
  return (
    <Box className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchResultsPage />} />
        <Route path="/my-bookings" element={<MyBookingsPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
