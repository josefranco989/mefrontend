import { ReactNode } from "react";

export interface AppRowProps {
  headline: string;
  icon: string;
  installed: boolean;
  coming: boolean;
  children: ReactNode;
}

export interface XmtpSettingsProps {}
