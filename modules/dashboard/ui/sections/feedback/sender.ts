import { IGetFeedBackResponse } from "@/modules/dashboard/services/models/IGetFeedBackResponse";

type FeedbackItem = IGetFeedBackResponse["list"][number];

const pickValue = (
  source: Record<string, unknown> | null | undefined,
  keys: string[],
): string | undefined => {
  if (!source) return undefined;

  for (const key of keys) {
    const value = source[key];

    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }

  return undefined;
};

/**
 * The feedback API may expose the sender on the item itself or inside a nested
 * patient/user object, so both shapes are supported.
 */
export const getFeedbackSender = (item: FeedbackItem) => {
  const record = item as unknown as Record<string, unknown>;

  const sources: Record<string, unknown>[] = [];

  ["patient", "user", "sender", "createdBy", "patientInfo", "account"].forEach(
    (key) => {
      const value = record[key];

      if (value && typeof value === "object") {
        sources.push(value as Record<string, unknown>);
      }
    },
  );

  sources.push(record);

  const fullName = sources
    .map((source) =>
      pickValue(source, [
        "fullName",
        "patientName",
        "displayName",
        "userName",
        "name",
      ]),
    )
    .find(Boolean);

  const firstName = sources
    .map((source) => pickValue(source, ["firstName"]))
    .find(Boolean);
  const lastName = sources
    .map((source) => pickValue(source, ["lastName"]))
    .find(Boolean);

  const name =
    fullName ??
    ([firstName, lastName].filter(Boolean).join(" ") || undefined);

  const mobile = sources
    .map((source) =>
      pickValue(source, ["mobile", "mobileNumber", "phoneNumber", "phone"]),
    )
    .find(Boolean);

  const nationalCode = sources
    .map((source) => pickValue(source, ["nationalCode", "nationalId"]))
    .find(Boolean);

  return { name, mobile, nationalCode };
};
