import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Store from './pages/Store';
import Create from './pages/Create';
import Cart from './pages/Cart';
import ProtectedRoute from "./components/protectedRoutes";
import './App.css'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/login" element={< Login />} />
          <Route path="/store" element={< Store />} />
          <Route path="/admin/create" element={<ProtectedRoute> <Create /></ProtectedRoute>} />
          <Route path="/cart" element={< Cart />} />
        </Routes>
      </Router>

    </>
  )
}

export default App
