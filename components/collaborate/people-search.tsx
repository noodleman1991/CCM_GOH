"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { SearchInput } from "@/components/ui/search-input";
import { useDirection } from "@/hooks/use-direction";

/** The search at the top of Collaborate: finds people, on the People page. */
export function PeopleSearch() {
  const t = useTranslations("collabSpace");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const dir = useDirection();
  const [q, setQ] = useState("");

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const search = q.trim();
        router.push(search ? `/collaborate/people?search=${encodeURIComponent(search)}` : "/collaborate/people");
      }}
      className="w-full max-w-xl"
    >
      <SearchInput
        containerClassName="w-full"
        placeholder={t("searchPeople")}
        aria-label={t("searchPeople")}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        dir={dir}
        onClear={q ? () => setQ("") : undefined}
        clearLabel={tCommon("clear")}
        enterKeyHint="search"
      />
    </form>
  );
}
