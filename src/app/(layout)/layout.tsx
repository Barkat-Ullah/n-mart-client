"use client";

import Footer from "../components/shared/Footer";
import Navbar from "../components/shared/Navbar";
import { StoreProvider, useStore } from "@/lib/store-context";

function LayoutShell({ children }: { children: React.ReactNode }) {
  const { cartCount, wishlistCount } = useStore();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar cartCount={cartCount} wishlistCount={wishlistCount} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <StoreProvider>
      <LayoutShell>{children}</LayoutShell>
    </StoreProvider>
  );
};

export default Layout;
