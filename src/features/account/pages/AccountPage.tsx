import { useAccount } from "@/features/account/hooks/useAccount";
import { AppHeader } from "@/shared/components/AppHeader";
import { PageHero } from "@/shared/components/PageHero";
import { LoadingState } from "@/shared/components/LoadingState";
import { ErrorState } from "@/shared/components/ErrorState";

export function AccountPage() {
  const { data: account, isLoading, isError } = useAccount();

  return (
    <div className="flex flex-1 flex-col pb-28">
      <AppHeader subtitle="Account Settings" showBackButton />
      <PageHero eyebrow="ACCOUNT" title="アカウント設定" />
      <div className="flex-1 px-5">
        {isLoading && <LoadingState label="アカウント情報を読み込み中..." />}
        {isError && <ErrorState message="アカウント情報の取得に失敗しました。" />}

        {account && (
          <div className="rounded-[20px] border border-line bg-white p-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-dark text-base font-extrabold text-white">
                {account.displayName.slice(0, 2).toUpperCase()}
              </span>
              <div>
                <p className="m-0 text-sm font-extrabold text-ink">{account.displayName}</p>
                <p className="m-0 mt-0.5 text-xs text-muted">{account.role}</p>
              </div>
            </div>
            <dl className="mt-5 flex flex-col gap-2 text-xs">
              <div className="flex justify-between border-t border-line pt-2.5">
                <dt className="text-muted">Hotel ID</dt>
                <dd className="m-0 text-ink">{account.hotelId}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2.5">
                <dt className="text-muted">Account ID</dt>
                <dd className="m-0 text-ink">{account.id}</dd>
              </div>
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
