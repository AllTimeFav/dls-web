import {
  Award,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Code2,
  FileCheck,
  Gem,
  Layers,
  MapPin,
  Megaphone,
  MessageSquareHeart,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  TrendingUp,
} from "lucide-react";
import type { PillarItem, ServiceIconKey } from "@/data/site";

export function ServiceIcon({
  name,
  className = "size-5",
}: {
  name: ServiceIconKey;
  className?: string;
}) {
  switch (name) {
    case "megaphone":
      return <Megaphone className={className} />;
    case "target":
      return <Target className={className} />;
    case "calendar":
      return <Calendar className={className} />;
    case "search":
      return <Search className={className} />;
    case "code":
      return <Code2 className={className} />;
    case "mapPin":
      return <MapPin className={className} />;
  }
}

export function PillarIcon({
  name,
  className = "size-5",
}: {
  name: PillarItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "shield":
      return <ShieldCheck className={className} />;
    case "clock":
      return <Clock className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "trending":
      return <TrendingUp className={className} />;
    case "gem":
      return <Gem className={className} />;
    case "message":
      return <MessageSquareHeart className={className} />;
    case "checkCircle":
      return <CheckCircle2 className={className} />;
    case "sliders":
      return <SlidersHorizontal className={className} />;
    case "fileCheck":
      return <FileCheck className={className} />;
    case "calendarCheck":
      return <CalendarCheck className={className} />;
    case "award":
      return <Award className={className} />;
  }
}
