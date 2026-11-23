import { describe, expect, it } from "vitest";
import { parseStoryTitle, tidyEnglish, translateStory } from "../../scripts/translations/stories";

/** Every story title in the CMS on 2026-11-23, exactly as stored. */
const TITLES = [
  "Sunday 's Lived Experience story - Mental health impacts of climate change - Nigeria",
  "Paul 's Lived Experience story - Mental health impacts of climate change - Anambra State, Nigeria",
  "Lindokuhle's Lived Experience story - Mental health impacts of climate change - Eswatini",
  "Dr. Elvis Tata's Lived Experience story - Mental health impact of climate change - Cameroon",
  "James' Lived Experience story - Mental health impacts of climate change - Solomon Islands",
  "Faye's Lived Experience story - Mental health impacts of climate change - Aotearoa /New Zealand",
  "Chloe's Lived Experience story - Mental health impacts of climate change - Australia",
  "Serena's Lived Experience story - Mental health impacts of climate change - Jordan",
  "Laila's Lived Experience story - Mental health impacts of climate change - Jordan",
  "Ibrahim's Lived Experience story - Mental health impacts of climate change - Iraq",
  "Abdullah's Lived Experience story - Mental health impacts of climate change - Iraq",
  "Vashti Eve's Lived Experience story - Mental health impacts of climate change - The Bahamas",
  "Raquel's Lived Experience story - Mental health impacts of climate change - Brazil",
  "Norton's Lived Experience story - Mental health impacts of climate change - Nicaragua",
  "Gloria's Lived Experience story - Mental health impacts of climate change - Haiti",
  "Samridha's Lived Experience story - Mental health impacts of climate change - Nepal and India",
  "Hilde's Lived Experience story - Mental health impacts of climate change - Germany",
  "Claire's Lived Experience story - Mental health impacts of climate change - Malta",
  "Charles'  Lived Experience story - Mental health impacts of climate change - Pennsylvania, USA",
  "Dr. Adrienne's Lived Experience story - Mental health impacts of climate change - California, USA",
  "Veronica's Lived Experience story - Mental health impacts of climate change - Philippines",
  "Marinel's Lived Experience story - Mental health impacts of climate change - Philippines",
  "Madihah's Lived Experience story - Mental health impacts of climate change - Malaysia",
  "Jhonatan's Lived Experience Story  - Mental health impacts of climate change - Indonesia",
  "Monuja's Lived Experience story - Mental health impacts of climate change -  Bangladesh",
  "Dharma's Lived Experience Story - Mental health impacts of climate change - Nepal",
  "Bektemir's Lived Experience story - Mental health impacts of climate change - Kyrgyzstan",
  "Bektursun's Lived Experience story - Mental health impacts of climate change - Kyrgyzstan",
  "Lived Experience story from India - Mental health impacts of climate change - India",
  "Laureen's Lived Experience story - Mental health impacts of climate change - Kenya",
  "Ibiso's Lived Experience story - Mental health impacts of climate change  - Nigeria",
  "Diya's Lived Experience story - Mental health impacts of climate change - India",
  "Laetania's Lived Experience story - Mental health impacts of climate change",
  "Dr Mercy's Lived Experience story - Mental health impacts of climate change - Kenya",
  "Leah's Lived Experience story - Mental health impacts of climate change - Kenya"
];

describe("story title translations", () => {
  it("translates every stored title into es, fr and ar", () => {
    for (const t of TITLES) {
      for (const lang of ["es", "fr", "ar"] as const) {
        const out = translateStory(t, lang);
        expect("problem" in out ? `${t} (${lang}): ${out.problem}` : "ok").toBe("ok");
      }
    }
  });

  it("leads with the name and keeps the hub's own wording", () => {
    expect(translateStory("Leah's Lived Experience story - Mental health impacts of climate change - Kenya", "es")).toEqual({
      title: "Leah: experiencia vivida del impacto del cambio climático en la salud mental — Kenia",
      description: "Un vídeo de experiencia vivida: Leah: experiencia vivida del impacto del cambio climático en la salud mental — Kenia",
    });
    expect((translateStory("Dr. Elvis Tata's Lived Experience story - Mental health impact of climate change - Cameroon", "fr") as { title: string }).title).toBe(
      "Dr. Elvis Tata : expérience vécue de l’impact du changement climatique sur la santé mentale — Cameroun",
    );
    expect((translateStory("Abdullah's Lived Experience story - Mental health impacts of climate change - Iraq", "ar") as { title: string }).title).toBe(
      "عبد الله: تجربة معاشة لأثر تغيّر المناخ على الصحة النفسية — العراق",
    );
  });

  it("handles the untidy imports", () => {
    expect(parseStoryTitle("Sunday 's Lived Experience story - Mental health impacts of climate change - Nigeria")).toEqual({ name: "Sunday", place: "Nigeria" });
    expect(parseStoryTitle("Charles'  Lived Experience story - Mental health impacts of climate change - Pennsylvania, USA")).toEqual({ name: "Charles", place: "Pennsylvania, USA" });
    expect(parseStoryTitle("Lived Experience story from India - Mental health impacts of climate change - India")).toEqual({ name: null, place: "India" });
    expect(parseStoryTitle("Laetania's Lived Experience story - Mental health impacts of climate change")).toEqual({ name: "Laetania", place: null });
    expect(tidyEnglish("Faye's story - Aotearoa /New Zealand")).toBe("Faye's story - Aotearoa / New Zealand");
  });

  it("refuses rather than guesses", () => {
    expect(translateStory("A story with another shape", "es")).toEqual({ problem: "title doesn't follow the story pattern" });
    expect(translateStory("Zed's Lived Experience story - Mental health impacts of climate change - Atlantis", "fr")).toHaveProperty("problem");
    expect(translateStory("Zed's Lived Experience story - Mental health impacts of climate change - Kenya", "ar")).toHaveProperty("problem");
  });
});
