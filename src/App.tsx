import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/common/Toast';
import { LocationModal } from './components/common/LocationModal';
import { AuthModal } from './pages/AuthModal';
import { CartDrawer } from './pages/CartDrawer';

// Pages
import { HomePage } from './pages/HomePage';
import { RestaurantDetailsPage } from './pages/RestaurantDetailsPage';
import { DiscoveryPage } from './pages/DiscoveryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminDashboard } from './pages/AdminDashboard';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { OffersSection } from './components/home/OffersSection';

const MainContent: React.FC = () => {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'restaurants':
        return <DiscoveryPage />;
      case 'restaurant-details':
        return <RestaurantDetailsPage />;
      case 'offers':
        return (
          <div className="min-h-screen bg-black text-white pt-8 pb-16">
            <OffersSection />
          </div>
        );
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'order-confirmation':
        return <OrderConfirmationPage />;
      case 'order-tracking':
        return <OrderTrackingPage />;
      case 'profile':
        return <ProfilePage />;
      case 'admin':
        return <AdminDashboard />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-electric-blue selection:text-black">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Routed Page Content */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Premium Footer */}
      <Footer />

      {/* Global Modals & Drawers */}
      <ToastContainer />
      <LocationModal />
      <AuthModal />
      <CartDrawer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
};

export default App;
