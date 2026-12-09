import { UserProvider } from "@/context/UserContext";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import StreakSync from "@/components/common/StreakSync";

/**
 * Site chrome (header, footer) for public marketing pages that live outside
 * the (root) route group.
 *
 * Like src/app/games/layout.tsx it does no server-side session work, so the
 * pages it wraps stay statically renderable. UserProvider picks the session
 * up on the client.
 */
export default function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <UserProvider user={null}>
      <Header />
      <StreakSync />
      <main className="pt-16">{children}</main>
      <Footer />
    </UserProvider>
  );
}
