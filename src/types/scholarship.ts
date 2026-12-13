export type Level = "BACHELOR" | "MASTER" | "PHD";
export type FundingType = "FULL" | "PARTIAL" | "TUITION_ONLY";

export interface Scholarship {
  id: string;
  slug: string;
  titleAr: string;
  provider: string;
  country: string;
  levels: Level[];
  fundingType: FundingType;
  deadline: string | null; // "YYYY-MM-DD"، و null تعني تقديم مفتوح
  opensAt: string | null;
  openToPalestinians: boolean;
  description: string;
  eligibility: string[];
  documents: string[];
  steps: string[];
  officialUrl: string;
  lastVerifiedAt: string; // "YYYY-MM-DD"
}