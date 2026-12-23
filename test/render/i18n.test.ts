import { describe, expect, it } from "vitest";
import { localizeNode, normalizeLocale, translateText } from "../../src/render/i18n";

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

  it("localizes DOM text & attributes round-trip while skipping subtitle overlays", () => {
    const makeEl = (tag: string, cls: string, attrs: Record<string, string> = {}) => {
      const children: any[] = [];
      const el: any = {
        nodeType: 1,
        localName: tag,
        className: cls,
        attrs: new Map(Object.entries(attrs)),
        get firstChild() {
          return children[0] ?? null;
        },
        getAttribute(k: string) {
          return this.attrs.has(k) ? this.attrs.get(k) : null;
        },
        setAttribute(k: string, v: string) {
          this.attrs.set(k, v);
        },
        closest(sel: string) {
          const tokens = sel.split(",").map((s) => s.trim());
          let cur: any = this;
          while (cur) {
            if (tokens.includes(cur.localName)) return cur;
            if (cur.className && tokens.some((t) => t.startsWith(".") && cur.className.split(" ").includes(t.slice(1)))) {
              return cur;
            }
            cur = cur.parentElement;
          }
          return null;
        },
        append(child: any) {
          if (children.length > 0) children[children.length - 1].nextSibling = child;
          child.parentElement = this;
          child.nextSibling = null;
          children.push(child);
        },
      };
      return el;
    };
    const makeText = (val: string) => ({ nodeType: 3, nodeValue: val, parentElement: null as any, nextSibling: null as any });

    const root = makeEl("div", "root");
    const btn = makeEl("button", "movi-settings-btn", { "aria-label": "Settings", title: "Settings" });
    const btnLabel = makeText("Playback Speed");
    btn.append(btnLabel);
    root.append(btn);

    const captionBox = makeEl("div", "movi-subtitle-overlay");
    const captionText = makeText("Play");
    captionBox.append(captionText);
    root.append(captionBox);

    localizeNode(root, "zh-CN");
    expect(btnLabel.nodeValue).toBe("播放速度");
    expect(btn.getAttribute("aria-label")).toBe("设置");
    expect(btn.getAttribute("title")).toBe("设置");
    // Caption text inside .movi-subtitle-overlay must never be altered.
    expect(captionText.nodeValue).toBe("Play");

    // Round-trip back to English restores original strings cleanly.
    localizeNode(root, "en");
    expect(btnLabel.nodeValue).toBe("Playback Speed");
    expect(btn.getAttribute("aria-label")).toBe("Settings");
    expect(captionText.nodeValue).toBe("Play");
  });
});
