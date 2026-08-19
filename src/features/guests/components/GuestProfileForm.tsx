import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { Guest, GuestProfile } from "@/shared/types/domain";
import { useUpdateGuest } from "@/features/guests/hooks/useUpdateGuest";
import { useToastStore } from "@/app/store/toastStore";
import { Chip } from "@/shared/components/Chip";
import { BulkInputButton } from "@/features/bulk-input/components/BulkInputButton";

const FORM_ID = "guest-profile-form";

const guestProfileFormSchema = z.object({
  roomNumber: z.string(),
  nationality: z.string(),
  religion: z.string(),
  languages: z.string(),
  foodRestrictions: z.string(),
  mobilityPreferences: z.string(),
  servicePreferences: z.string(),
  anniversary: z.string(),
  preferences: z.string(),
  dislikes: z.string(),
  activityPreferences: z.string(),
  restaurantPreferences: z.string(),
  notes: z.string(),
});

type GuestProfileFormValues = z.infer<typeof guestProfileFormSchema>;

const FIELD_LAYOUT: Array<{ name: keyof GuestProfileFormValues; label: string; placeholder: string; full?: boolean }> = [
  { name: "foodRestrictions", label: "食事・制限", placeholder: "例：牛乳アレルギー、ヴィーガン" },
  { name: "mobilityPreferences", label: "移動・行動", placeholder: "例：早朝出発、タクシー希望" },
  { name: "servicePreferences", label: "接客上の注意", placeholder: "例：静かな案内、短く説明" },
  { name: "anniversary", label: "記念日", placeholder: "例：結婚記念日" },
  { name: "preferences", label: "好み", placeholder: "例：甘党" },
  { name: "dislikes", label: "苦手", placeholder: "例：辛いもの" },
  { name: "activityPreferences", label: "アクティビティ", placeholder: "例：観光希望" },
  { name: "restaurantPreferences", label: "レストラン", placeholder: "例：和食希望" },
  { name: "roomNumber", label: "客室", placeholder: "例：1208" },
  { name: "nationality", label: "国籍", placeholder: "例：Germany" },
  { name: "religion", label: "宗教", placeholder: "例：Islam" },
  { name: "languages", label: "言語（カンマ区切り）", placeholder: "例：Japanese, English" },
  { name: "notes", label: "追記メモ", placeholder: "個別メモを入力", full: true },
];

function joinList(values: string[] | undefined): string {
  return (values ?? []).join(", ");
}

function splitList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function toFormValues(guest: Guest): GuestProfileFormValues {
  const { profile } = guest;
  return {
    roomNumber: guest.roomNumber ?? "",
    nationality: profile.nationality ?? "",
    religion: profile.religion ?? "",
    languages: joinList(profile.languages),
    foodRestrictions: joinList(profile.foodRestrictions),
    mobilityPreferences: joinList(profile.mobilityPreferences),
    servicePreferences: joinList(profile.servicePreferences),
    anniversary: profile.anniversary ?? "",
    preferences: joinList(profile.preferences),
    dislikes: joinList(profile.dislikes),
    activityPreferences: joinList(profile.activityPreferences),
    restaurantPreferences: joinList(profile.restaurantPreferences),
    notes: profile.notes ?? "",
  };
}

function toUpdateGuestInput(
  values: GuestProfileFormValues,
  lastBulkInputText: string | undefined,
): { roomNumber: string; profile: GuestProfile } {
  return {
    roomNumber: values.roomNumber,
    profile: {
      nationality: values.nationality || undefined,
      religion: values.religion || undefined,
      languages: splitList(values.languages),
      foodRestrictions: splitList(values.foodRestrictions),
      mobilityPreferences: splitList(values.mobilityPreferences),
      servicePreferences: splitList(values.servicePreferences),
      anniversary: values.anniversary || undefined,
      preferences: splitList(values.preferences),
      dislikes: splitList(values.dislikes),
      activityPreferences: splitList(values.activityPreferences),
      restaurantPreferences: splitList(values.restaurantPreferences),
      notes: values.notes || undefined,
      lastBulkInputText,
    },
  };
}

function collectQuickTags(profile: GuestProfile): string[] {
  return [
    ...(profile.foodRestrictions ?? []),
    ...(profile.mobilityPreferences ?? []),
    ...(profile.servicePreferences ?? []),
  ];
}

export function GuestProfileForm({ guest }: { guest: Guest }) {
  const updateGuest = useUpdateGuest(guest.id);
  const showToast = useToastStore((state) => state.showToast);
  const { register, handleSubmit } = useForm<GuestProfileFormValues>({
    resolver: zodResolver(guestProfileFormSchema),
    defaultValues: toFormValues(guest),
  });

  const onSubmit = handleSubmit((values) => {
    updateGuest.mutate(toUpdateGuestInput(values, guest.profile.lastBulkInputText), {
      onSuccess: () => showToast("個人情報を更新しました"),
    });
  });

  const quickTags = collectQuickTags(guest.profile);

  return (
    <article className="mb-3.5 rounded-[20px] border border-line bg-white p-4">
      <div className="flex items-start justify-between gap-2.5">
        <div>
          <p className="m-0 text-[10px] font-extrabold text-accent-dark">PERSONAL INFO</p>
          <h3 className="m-0 mt-0.5 font-serif text-xl text-ink">個別対応情報</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <BulkInputButton guestId={guest.id} />
          <button
            type="submit"
            form={FORM_ID}
            disabled={updateGuest.isPending}
            className="rounded-xl bg-gradient-to-br from-accent to-accent-dark px-3.5 py-2.5 text-[11px] font-extrabold text-white disabled:opacity-40"
          >
            {updateGuest.isPending ? "保存中..." : "保存"}
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {quickTags.length > 0 ? quickTags.map((tag) => <Chip key={tag}>{tag}</Chip>) : <Chip>未入力</Chip>}
      </div>

      <div className="mt-3 rounded-2xl border border-dashed border-accent/30 bg-white p-3">
        <span className="rounded-full bg-accent-light px-2.5 py-1 text-[10px] font-extrabold text-accent-dark">
          最新の一括入力
        </span>
        <p className="mt-2 whitespace-pre-line text-[11px] leading-relaxed text-[#55496a]">
          {guest.profile.lastBulkInputText || "まだ一括入力はありません。"}
        </p>
      </div>

      <form id={FORM_ID} onSubmit={onSubmit} className="mt-3.5 grid grid-cols-2 gap-2.5">
        {FIELD_LAYOUT.map((field) => (
          <label
            key={field.name}
            className={`flex flex-col gap-1.5 text-[11px] font-extrabold text-[#55496a] ${
              field.full ? "col-span-2" : ""
            }`}
          >
            {field.label}
            {field.full ? (
              <textarea
                {...register(field.name)}
                rows={4}
                placeholder={field.placeholder}
                className="w-full rounded-2xl border border-line bg-white px-3 py-2.5 text-sm font-normal text-ink outline-none focus:border-accent"
              />
            ) : (
              <input
                {...register(field.name)}
                placeholder={field.placeholder}
                className="w-full rounded-2xl border border-line bg-white px-3 py-2.5 text-sm font-normal text-ink outline-none focus:border-accent"
              />
            )}
          </label>
        ))}
      </form>
    </article>
  );
}
