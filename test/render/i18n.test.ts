import { describe, expect, it } from "vitest";
import { normalizeLocale, translateText } from "../../src/render/i18n";

describe("movi-player i18n (Chinese mode)", () => {
  it("normalizes zh variants to zh-CN and defaults others to en", () => {
    expect(normalizeLocale("zh")).toBe("zh-CN");
    expect(normalizeLocale("zh-CN")).toBe("zh-CN");
    expect(normalizeLocale("zh-cn")).toBe("zh-CN");
    expect(normalizeLocale("zh_TW")).toBe("zh-CN");
    expect(normalizeLocale("en")).toBe("en");
    expect(normalizeLocale(null)).toBe("en");
    expect(normalizeLocale(undefined)).toBe("en");
  });

  it("translates built-in UI labels, dynamic OSDs, and menu counts to Chinese while leaving media names intact", () => {
    expect(translateText("Play", "zh-CN")).toBe("播放");
    expect(translateText("Playback Speed", "zh-CN")).toBe("播放速度");
    expect(translateText("Subtitles Off", "zh-CN")).toBe("字幕已关闭");
    expect(translateText("Quality", "zh-CN")).toBe("画质");
    expect(translateText("Settings", "zh-CN")).toBe("设置");
    expect(translateText("Speed 1.5x", "zh-CN")).toBe("倍速 1.5x");
    expect(translateText("Subtitle Delay: +0.5s", "zh-CN")).toBe("字幕延迟：+0.5s");
    expect(translateText("3 subtitle tracks available", "zh-CN")).toBe("共 3 个可用字幕");
    expect(translateText("Only in 原画 — switch source to use it", "zh-CN")).toBe(
      "仅原画可用 — 请切换画质",
    );
    expect(translateText("Auto (1080p)", "zh-CN")).toBe("自动 (1080p)");

    // Media titles & subtitle filenames are untouched
    expect(translateText("JoJo S05E29.chs.ass", "zh-CN")).toBe("JoJo S05E29.chs.ass");
    expect(translateText("原画", "zh-CN")).toBe("原画");
    expect(translateText("1080P", "zh-CN")).toBe("1080P");

    // English mode is an identity no-op
    expect(translateText("Play", "en")).toBe("Play");
    expect(translateText("Speed 1.5x", "en")).toBe("Speed 1.5x");
  });
});
