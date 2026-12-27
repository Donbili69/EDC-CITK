import connectOptionsData from "@/lib/mock-data/connect-options.json";
import type { ConnectOption, FormSubmission } from "@/lib/types";

const connectOptions = connectOptionsData as ConnectOption[];

export async function getConnectOptions(): Promise<ConnectOption[]> {
  return connectOptions;
}

export async function getConnectOption(
  kind: FormSubmission["kind"],
): Promise<ConnectOption | null> {
  return connectOptions.find((option) => option.kind === kind) ?? null;
}
