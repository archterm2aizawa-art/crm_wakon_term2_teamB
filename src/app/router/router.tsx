import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/app/layout/AppLayout";
import { GroupListPage } from "@/features/groups/pages/GroupListPage";
import { GroupDetailPage } from "@/features/groups/pages/GroupDetailPage";
import { GuestDetailPage } from "@/features/guests/pages/GuestDetailPage";
import { PersonAiPage } from "@/features/conversations/pages/PersonAiPage";
import { KnowledgePage } from "@/features/knowledge/pages/KnowledgePage";
import { AccountPage } from "@/features/account/pages/AccountPage";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/groups" replace />} />
        <Route path="/groups" element={<GroupListPage />} />
        <Route path="/groups/:groupId" element={<GroupDetailPage />} />
        <Route path="/guests/:guestId" element={<GuestDetailPage />} />
        <Route path="/guests/:guestId/ai" element={<PersonAiPage />} />
        <Route path="/knowledge" element={<KnowledgePage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="*" element={<Navigate to="/groups" replace />} />
      </Route>
    </Routes>
  );
}
