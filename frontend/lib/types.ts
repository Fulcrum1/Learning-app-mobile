export type Site = {
  id: string;
  name: string;
  url: string;
};

export type SiteDetail = {
  id: string;
  name: string;
  url: string;
  status: "online" | "offline" | "checking" | "error";
  lastCheck: string;
  responseTime?: number;
  errorMessage?: string;
  httpStatus?: number;
}

export type User = {
  id: string;
  name: string;
  email: string;
}