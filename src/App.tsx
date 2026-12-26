// src/App.tsx

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import { ThemeProvider } from "./components/ThemeProvider"
import MainLayout from "./layouts/MainLayout"
import AdminLayout from "./layouts/AdminLayout"

// Public pages
import Home from "./pages/Home"
import AllListings from "./pages/AllListings"
import Categories from "./pages/Categories"
import About from "./pages/About"
import HowItWorks from "./pages/HowItWorks"
import RentListings from "./pages/RentListings"
import Wanted from "./pages/Wanted"
import CreateWantedAd from "./components/CreateWantedAd"
// Auth
import Login from "./pages/Login"
import Register from "./pages/Register"
import ForgotPassword from "./pages/ForgotPassword"
import ResetPassword from "./pages/ResetPassword"

// User
import Profile from "./pages/Profile"
import SellerDashboard from "./pages/SellerDashboard"
import Favorites from "./pages/Favorites"
import Notifications from "./pages/Notifications"

// Listings
import CreateListing from "./pages/CreateListing"
import EditListing from "./pages/EditListing"
import ListingDetails from "./pages/ListingDetails"

// Messages / AI
import Messages from "./pages/Messages"
import MessagesInbox from "./pages/MessagesInbox"
import AISearch from "./pages/AISearch"

// Admin
import AdminDashboard from "./pages/AdminDashboard"
import AdminUsers from "./pages/AdminUsers"
import AdminListings from "./pages/AdminListings"
import AdminCategories from "./pages/AdminCategories"
import AdminReports from "./pages/AdminReports"
import AdminAnalytics from "./pages/AdminAnalytics"
import AdminConversations from "./pages/AdminConversations"
import AdminActivityLog from "./pages/AdminActivityLog"
import AdminNotifications from "./pages/AdminNotifications"


// Legal / help
import Terms from "./pages/Terms"
import Privacy from "./pages/Privacy"
import Help from "./pages/Help"
import Cookies from "./pages/Cookies"

import NotFound from "./pages/NotFound"
import WantedFeed from "./components/WantedFeed"

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Home retains its existing full-featured header and behavior. */}
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />

          {/* Dedicated All Listings page */}
          <Route path="/listings" element={<AllListings />} />

          {/* Shared layout for standalone information pages. */}
          <Route element={<MainLayout />}>
            <Route path="/categories" element={<Categories />} />
            <Route path="/about" element={<About />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/ibikodeshwa" element={<RentListings />} />
            {/* Legal & help */}
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/help" element={<Help />} />
            <Route path="/cookies" element={<Cookies />} />
          </Route>

          <Route path="/wanted" element={<Wanted />} />
          <Route path="/create-wanted-ad" element={<CreateWantedAd />} />
          <Route path="/wanted-feed" element={<WantedFeed />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* User pages */}
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<SellerDashboard />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/notifications" element={<Notifications />} />

          {/* Listings */}
          <Route path="/create-listing" element={<CreateListing />} />
          <Route path="/edit-listing/:id" element={<EditListing />} />
          <Route path="/listing/:id" element={<ListingDetails />} />

          {/* Messages */}
          <Route path="/messages/:conversationId" element={<Messages />} />
          <Route path="/messages" element={<MessagesInbox />} />

          {/* AI search */}
          <Route path="/ai-search" element={<AISearch />} />

          {/* Admin */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="listings" element={<AdminListings />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="conversations" element={<AdminConversations />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="activity-log" element={<AdminActivityLog />} />
            <Route path="notifications" element={<AdminNotifications />} />
          </Route>

          

          {/* Convenience aliases */}
          <Route path="/faq" element={<Navigate to="/help" replace />} />

          {/* Not found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App