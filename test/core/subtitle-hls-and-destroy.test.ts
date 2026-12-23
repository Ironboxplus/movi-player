import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import type { SubtitleRenderer } from "../../src/types";

vi.mock("../../dist/wasm/movi.js", () => ({ default: vi.fn(async () => ({})) }));
vi.mock("dashjs", () => ({ MediaPlayer: vi.fn() }));
vi.mock("shaka-player/dist/shaka-player.compiled", () => ({
  default: {
    Player: { isBrowserSupported: vi.fn(() => false) },
    polyfill: { installAll: vi.fn() },
    net: { NetworkingEngine: { RequestType: { LICENSE: 1 } } },
  },
}));

let MoviPlayerCtor: any;

function makePlayer(): any {
  vi.stubGlobal("document", {
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    visibilityState: "visible",
  });
  vi.stubGlobal("window", {
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    setInterval: globalThis.setInterval,
    clearInterval: globalThis.clearInterval,
    setTimeout: globalThis.setTimeout,
    clearTimeout: globalThis.clearTimeout,
  });
  return new MoviPlayerCtor({
    source: { type: "url", url: "https://example.invalid/video.mkv" },
    renderer: "canvas",
  });
}

describe("MoviPlayer custom subtitle renderer (HLS & episode-switch lifecycle)", () => {
  beforeAll(async () => {
    const mod = await import("../../src/core/MoviPlayer");
    MoviPlayerCtor = mod.MoviPlayer;
  }, 15000);

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("drives the custom ASS renderer from streamWrapper time and dimensions on HLS (115 1080P)", () => {
    let rafCallback: FrameRequestCallback | null = null;
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      rafCallback = cb;
      return 1;
    });
    vi.stubGlobal("cancelAnimationFrame", vi.fn());

    const player = makePlayer();
    // Simulate active HLS playback (Shaka/HLSPlayerWrapper): clock stays at 0,
    // real media time and video dimensions come from streamWrapper.
    player.streamWrapper = {
      getCurrentTime: () => 123.45,
      getVideoElement: () => ({ videoWidth: 1920, videoHeight: 1080 }),
      getCanvasRenderer: () => ({ setSubtitleCues: vi.fn() }),
      destroy: vi.fn(),
    };

    const render = vi.fn();
    const renderer: SubtitleRenderer = {
      configure: vi.fn(async () => {}),
      pushPacket: vi.fn(),
      render,
      setDelay: vi.fn(),
      clear: vi.fn(),
      release: vi.fn(),
      destroy: vi.fn(),
    };

    player.setSubtitleRenderer(renderer);
    expect(rafCallback).not.toBeNull();
    rafCallback!(0);

    expect(render).toHaveBeenCalledTimes(1);
    expect(render).toHaveBeenCalledWith(123.45, 1920, 1080);

    player.destroy();
  });

  it("releases the shared custom subtitle renderer on destroy so the next episode does not inherit stale subtitles", () => {
    vi.stubGlobal("requestAnimationFrame", vi.fn(() => 1));
    vi.stubGlobal("cancelAnimationFrame", vi.fn());

    const player = makePlayer();
    const release = vi.fn();
    const destroy = vi.fn();
    const renderer: SubtitleRenderer = {
      configure: vi.fn(async () => {}),
      pushPacket: vi.fn(),
      render: vi.fn(),
      setDelay: vi.fn(),
      clear: vi.fn(),
      release,
      destroy,
    };

    player.setSubtitleRenderer(renderer);
    player.destroy();

    expect(release).toHaveBeenCalledTimes(1);
    // Element owns destroy() across source switches; player must only release().
    expect(destroy).not.toHaveBeenCalled();
  });
});
