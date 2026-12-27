import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { brand } from './config/brand';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ReservePage } from './pages/ReservePage';
import { PlaceholderPage } from './pages/PlaceholderPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/reserve" element={<ReservePage />} />

          {/* Standard package routes only */}
          {brand.isStandard && (
            <>
              <Route path="/order" element={<PlaceholderPage title="Order Online" />} />
              <Route path="/cart" element={<PlaceholderPage title="Cart" />} />
              <Route path="/checkout" element={<PlaceholderPage title="Checkout" />} />
              <Route path="/order/confirmation" element={<PlaceholderPage title="Order Confirmation" />} />
              <Route path="/admin/login" element={<PlaceholderPage title="Admin Login" />} />
              <Route path="/admin" element={<PlaceholderPage title="Admin Dashboard" />} />
            </>
          )}

          <Route path="*" element={<PlaceholderPage title="Page Not Found (404)" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
