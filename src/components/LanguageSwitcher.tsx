import { useTranslation } from "react-i18next";
import { Check, ChevronDown, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SUPPORTED_LANGS } from "@/i18n/config";
import { cn } from "@/lib/utils";

const LABELS: Record<string, string> = {
  en: "EN",
  fr: "FR",
  ar: "ع",
};

const FULL_LABELS: Record<string, string> = {
  en: "English",
  fr: "Français",
  ar: "العربية",
};

export const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();
  const current = (i18n.resolvedLanguage || i18n.language || "en").slice(0, 2);

  return (
    <DropdownMenu modal={false} dir={i18n.dir()}>
      <DropdownMenuTrigger
        className="group inline-flex items-center gap-1.5 px-2 py-2 text-foreground/70 hover:text-foreground data-[state=open]:text-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={t("lang.label")}
        title={t("lang.label")}
      >
        <Globe className="w-4 h-4" />
        <span className="font-mono text-xs tracking-wide">{LABELS[current] ?? current.toUpperCase()}</span>
        <ChevronDown className="w-3 h-3 opacity-60 transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="min-w-[10rem]">
        {SUPPORTED_LANGS.map((lng) => (
          <DropdownMenuItem
            key={lng}
            lang={lng}
            onSelect={() => i18n.changeLanguage(lng)}
            className={cn("justify-between", current === lng && "font-medium text-primary focus:text-primary")}
          >
            {FULL_LABELS[lng]}
            {current === lng && <Check className="w-4 h-4" aria-hidden="true" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSwitcher;
