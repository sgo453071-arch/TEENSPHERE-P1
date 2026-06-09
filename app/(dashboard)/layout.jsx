import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Sidebar from "@/components/dashboard/sidebar";
import MobileNav from "@/components/dashboard/mobile-nav";
import Header from "@/components/dashboard/header";
import AnimatedBackground from "@/components/layout/animated-background";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardLayout({ children }) {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/5 to-transparent"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[50%] bg-secondary/5 rounded-full blur-[100px]"></div>
      </div>

      <Sidebar />
      <MobileNav />

      <div className="flex-1 flex flex-col md:ml-64 transition-all duration-300 relative z-10 w-full min-w-0">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto pb-20 md:pb-8 p-4 md:p-8 custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}
