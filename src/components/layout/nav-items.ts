import { Home, ScanFace, SquareDashedMousePointer } from "lucide-react";
import { paths } from "@/routes/paths";

export const NAV_ITEMS = [
  { to: paths.home, label: "Home", Icon: Home },
  { to: paths.metahumanSdk, label: "MetaHuman · SDK", Icon: ScanFace },
  { to: paths.metahumanIframe, label: "MetaHuman · Iframe", Icon: SquareDashedMousePointer },
];
