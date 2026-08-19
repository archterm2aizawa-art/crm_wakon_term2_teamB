import { Outlet } from "react-router-dom";
import { SideMenu } from "@/app/layout/SideMenu";
import { BottomNav } from "@/app/layout/BottomNav";
import { Toast } from "@/shared/components/Toast";

export function AppLayout() {
  return (
    <div className="flex h-screen justify-center bg-surface-stage md:items-center md:py-6">
      <div className="relative flex h-full w-full max-w-3xl flex-col overflow-hidden bg-surface-paper md:h-[min(900px,calc(100vh-48px))] md:rounded-[36px] md:shadow-card">
        <div className="flex flex-1 flex-col overflow-y-auto">
          <Outlet />
        </div>
        <BottomNav />
        <SideMenu />
        <Toast />
      </div>
    </div>
  );
}
