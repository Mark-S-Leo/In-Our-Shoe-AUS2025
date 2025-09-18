import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Layout components
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import SkipLinks from './components/layout/SkipLinks';
import Loading from './components/ui/Loading';

// Page components
import HomePage from './pages/HomePage';

function App() {
  const { t: _t } = useTranslation('common');

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text-primary)' }}>
      <SkipLinks />
      <Header />
      
      <main id="main-content" role="main" className="flex-1">
        <Suspense 
          fallback={
            <Loading 
              fullScreen 
              variant="bouncing"
              text="Loading amazing content..."
            />
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            
            {/* Placeholder routes - components will be created later */}
            <Route 
              path="/about" 
              element={
                <div className="container-responsive py-16">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-8">About Us 🌟</h1>
                    <p className="text-lg text-neutral-600">Coming soon... This page will tell our amazing story!</p>
                  </div>
                </div>
              } 
            />
            <Route 
              path="/stories" 
              element={
                <div className="container-responsive py-16">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-8">Stories 📖</h1>
                    <p className="text-lg text-neutral-600">Coming soon... Inspiring stories await!</p>
                  </div>
                </div>
              } 
            />
            <Route 
              path="/team" 
              element={
                <div className="container-responsive py-16">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-8">Our Team 👥</h1>
                    <p className="text-lg text-neutral-600">Coming soon... Meet our incredible team!</p>
                  </div>
                </div>
              } 
            />
            <Route 
              path="/events" 
              element={
                <div className="container-responsive py-16">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-8">Events 🎉</h1>
                    <p className="text-lg text-neutral-600">Coming soon... Exciting events coming up!</p>
                  </div>
                </div>
              } 
            />
            <Route 
              path="/demo" 
              element={
                <div className="container-responsive py-16">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-8">Interactive Demo �</h1>
                    <p className="text-lg text-neutral-600">Coming soon... Experience our interactive demo!</p>
                  </div>
                </div>
              } 
            />
            <Route 
              path="/contact" 
              element={
                <div className="container-responsive py-16">
                  <div className="text-center">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-8">Contact Us 📬</h1>
                    <p className="text-lg text-neutral-600">Coming soon... Get in touch with us!</p>
                  </div>
                </div>
              } 
            />
            
            {/* Legal pages */}
            <Route 
              path="/privacy" 
              element={
                <div className="container-responsive py-16">
                  <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-8">Privacy Policy 🔒</h1>
                    <div className="prose prose-lg">
                      <p>Your privacy is important to us. This privacy policy will be detailed soon.</p>
                    </div>
                  </div>
                </div>
              } 
            />
            <Route 
              path="/accessibility" 
              element={
                <div className="container-responsive py-16">
                  <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-bold text-neutral-900 mb-8">Accessibility Statement ♿</h1>
                    <div className="prose prose-lg">
                      <p>We are committed to ensuring digital accessibility for people with disabilities.</p>
                      <p>This website is designed to be WCAG 2.1 AA compliant.</p>
                    </div>
                  </div>
                </div>
              } 
            />
            
            {/* 404 Page */}
            <Route 
              path="*" 
              element={
                <div className="container-responsive py-16">
                  <div className="text-center">
                    <div className="text-8xl mb-8">👟</div>
                    <h1 className="text-4xl font-bold text-neutral-900 mb-4">Page Not Found</h1>
                    <p className="text-lg text-neutral-600 mb-8">
                      Looks like you've wandered off the path. Let's get you back on track!
                    </p>
                    <a 
                      href="/" 
                      className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      <span>🏠</span>
                      <span>Go Home</span>
                    </a>
                  </div>
                </div>
              } 
            />
          </Routes>
        </Suspense>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
