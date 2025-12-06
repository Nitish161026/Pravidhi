import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PravidhiHome from './components/Home/PravidhiHome'
import RecipesLibrary from './pages/RecipesLibrary/RecipesLibrary'
import StartCooking from './pages/StartCooking/StartCooking'
import About from './pages/About/About'
import Register from './pages/Register/Register'
import Login from './pages/Login/Login'
import Features from './pages/Features/Features'
import ProtectedRoute from './ProtectedRoutes'
import SuggestionForm from './components/SuggestionForm/SuggestionForm'
import SupportDesk from './pages/SupportDesk/SupportDesk'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PravidhiHome />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/suggestion" element={<SuggestionForm />} />
        <Route path="/support-desk" element={<SupportDesk />} />

        {/* ✅ Protected routes */}
        <Route
          path="/recipes-library"
          element={
            <ProtectedRoute>
              <RecipesLibrary />
            </ProtectedRoute>
          }
        />
        <Route
          path="/start-cooking/:id"
          element={
            <ProtectedRoute>
              <StartCooking />
            </ProtectedRoute>
          }
        />
        <Route
          path="/about"
          element={
            <ProtectedRoute>
              <About />
            </ProtectedRoute>
          }
        />
        <Route
          path="/features"
          element={
            <ProtectedRoute>
              <Features />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}

export default App
