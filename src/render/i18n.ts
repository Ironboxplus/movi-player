/**
 * Lightweight UI localization for <movi-player>.
 *
 * Defaults to "en" (no-op) so every existing host and test sees unchanged
 * English strings. Passing `lang="zh-CN"` (or `locale="zh-CN"`, or any `zh*`
 * tag) translates built-in controls, menus, settings, tooltips, OSDs,
 * shortcuts, and stats labels into Simplified Chinese while leaving video
 * captions, track filenames, and media titles untouched.
 */

export type MoviLocale = "en" | "zh-CN";

export function normalizeLocale(raw: string | null | undefined): MoviLocale {
  const v = (raw || "").trim().toLowerCase().replace(/_/g, "-");
  if (v === "zh" || v.startsWith("zh-")) return "zh-CN";
  return "en";
}

const ZH_CN_EXACT: Record<string, string> = {
  // Transport & primary controls
  Play: "播放",
  Pause: "暂停",
  "Play / Pause": "播放 / 暂停",
  Previous: "上一个",
  Next: "下一个",
  "Next in Queue": "下一个视频",
  "Previous in Queue": "上一个视频",
  "Back 10 seconds": "快退 10 秒",
  "Forward 10 seconds": "快进 10 秒",
  "Seek ±10s": "快进 / 快退 10 秒",
  "Seek to Start": "回到开头",
  "Frame Step": "逐帧步进",
  "-1 Frame": "上一帧",
  "+1 Frame": "下一帧",
  Mute: "静音",
  Unmute: "取消静音",
  Muted: "已静音",
  "Mute / Unmute": "静音 / 取消静音",
  Volume: "音量",
  "Go to live edge": "跳转到直播最新位置",
  LIVE: "直播",
  Chapters: "章节",
  "Show elapsed time": "显示已播时长",
  "Show remaining time": "显示剩余时长",

  // Fullscreen / PiP / window
  Fullscreen: "全屏",
  "Full screen": "全屏",
  "Exit fullscreen": "退出全屏",
  "Exit full screen": "退出全屏",
  "Picture in Picture": "画中画",
  "Picture-in-Picture": "画中画",
  "Picture-in-picture": "画中画",
  "Exit Picture-in-Picture": "退出画中画",

  // Menus & sections
  Settings: "设置",
  "Close settings": "关闭设置",
  More: "更多",
  Back: "返回",
  Close: "关闭",
  Cancel: "取消",
  Resume: "继续播放",
  Reset: "重置",
  Playback: "播放",
  Enhancements: "增强",
  Other: "其他",
  On: "开",
  Off: "关",
  Auto: "自动",
  Normal: "正常",
  "(Normal)": "(正常)",
  Default: "默认",

  // Quality / Speed / Audio / Subtitles
  Quality: "画质",
  "Playback Speed": "播放速度",
  "Playback speed": "播放速度",
  "Speed Up/Down": "加速 / 减速",
  Speed: "倍速",
  "Audio Track": "音轨",
  "Audio track": "音轨",
  "Audio Tracks": "音轨",
  "Audio tracks": "音轨",
  "Audio Output": "音频输出",
  "Audio output": "音频输出",
  "Cycle Audio": "切换音轨",
  "Subtitle Track": "字幕",
  "Subtitle track": "字幕",
  Subtitles: "字幕",
  "Subtitles Off": "字幕已关闭",
  "Subtitles off": "字幕已关闭",
  "Cycle Subtitles": "切换字幕",
  "Add subtitle…": "添加本地字幕…",
  "Add subtitle...": "添加本地字幕…",
  "Customize subtitles": "字幕样式设置",
  "Subtitle delay": "字幕延迟",
  "Subtitle Delay": "字幕延迟",
  "Subtitle delay in seconds": "字幕延迟（秒）",
  "Subtitle delay back": "字幕提前",
  "Subtitle delay forward": "字幕延后",
  "Browse subtitles": "浏览字幕",
  "SRT, VTT or TTML": "支持 SRT、VTT、ASS 或 TTML",
  "Font size": "字体大小",
  "Text color": "文字颜色",
  Background: "背景",
  "Background opacity": "背景不透明度",
  "Edge style": "文字边缘",
  None: "无",
  Shadow: "阴影",
  Outline: "描边",
  Raised: "浮雕",
  White: "白色",
  Yellow: "黄色",
  Cyan: "青色",
  Green: "绿色",
  Magenta: "品红",
  Red: "红色",
  Black: "黑色",
  "Sample subtitle": "字幕效果预览",
  "Preview subtitle": "字幕效果预览",

  // Aspect / video adjustments / enhancements
  Aspect: "画面比例",
  "Aspect Ratio": "画面比例",
  "Aspect ratio": "画面比例",
  Contain: "适应",
  Cover: "填充",
  Stretch: "拉伸",
  Fill: "拉伸",
  Zoom: "缩放",
  "Rotate Video": "旋转画面",
  "Rotate video": "旋转画面",
  Rotation: "旋转角度",
  Loop: "循环播放",
  "Loop On": "循环播放：开",
  "Loop Off": "循环播放：关",
  Shuffle: "随机播放",
  "Shuffle On": "随机播放：开",
  "Shuffle Off": "随机播放：关",
  "Stable Volume": "音量均衡",
  "Stable volume": "音量均衡",
  "Stable Volume On": "音量均衡：开",
  "Stable Volume Off": "音量均衡：关",
  "Crop Black Bars": "裁切黑边",
  "Crop black bars": "裁切黑边",
  "Crop Black Bars On": "裁切黑边：开",
  "Crop Black Bars Off": "裁切黑边：关",
  "Ambient Mode": "环境光模式",
  "Ambient mode": "环境光模式",
  "Ambient Mode On": "环境光模式：开",
  "Ambient Mode Off": "环境光模式：关",
  "HDR Mode": "HDR 模式",
  "HDR On": "HDR：开",
  "HDR Off": "HDR：关",
  Snapshot: "截图",
  "Snapshot saved": "截图已保存",
  Timeline: "时间轴",
  "Stats for nerds": "详细统计信息",
  "Stats for Nerds": "详细统计信息",
  "Keyboard Shortcuts": "快捷键",
  "This Panel": "快捷键面板",

  // Stats panel sections & labels
  Video: "视频",
  Audio: "音频",
  Container: "容器",
  System: "系统",
  Player: "播放器",
  "Playback State": "播放状态",
  "Master Clock": "主时钟",
  "Playback Rate": "播放倍速",
  "A/V Sync": "音画同步",
  "Decode Path": "解码方式",
  "Audio Buffer": "音频缓冲",
  "Video Codec": "视频编码",
  "Video Decoder": "视频解码器",
  Resolution: "分辨率",
  "Frame Rate": "帧率",
  "Video Bitrate": "视频码率",
  "Pixel Format": "像素格式",
  "Color Space": "色彩空间",
  "Color Range": "色彩范围",
  "Color Primaries": "色域原色",
  "Color Transfer": "传输特性",
  "Video Queue": "视频队列",
  "Frames Rendered": "已渲染帧数",
  "Audio Codec": "音频编码",
  "Audio Decoder": "音频解码器",
  Language: "语言",
  "Sample Rate": "采样率",
  Channels: "声道",
  "Audio Bitrate": "音频码率",
  Subtitle: "字幕",
  "Total Bitrate": "总码率",
  "File Size": "文件大小",
  Downloaded: "已下载",
  "Network Speed": "网络速度",
  "Connection Time": "连接耗时",
  "Disk Read": "磁盘读取",
  "Read Speed": "读取速度",
  "Memory Used": "已用内存",
  "Memory Limit": "内存上限",
  Loading: "加载中",
  "Loading…": "加载中…",
  "Loading...": "加载中…",
  Buffering: "缓冲中",
  "Buffering…": "缓冲中…",
};

const ZH_CN_PATTERNS: Array<[RegExp, (...args: string[]) => string]> = [
  [/^Speed\s+([0-9.]+x)$/i, (_m, speed) => `倍速 ${speed}`],
  [/^Volume:?\s*(\d+%)$/i, (_m, pct) => `音量 ${pct}`],
  [/^Subtitle Delay:\s*(.+)$/i, (_m, delay) => `字幕延迟：${delay}`],
  [
    /^Only in (.+?) — switch source to use it$/,
    (_m, label) => `仅${label}可用 — 请切换画质`,
  ],
  [
    /^(\d+)\s+subtitle tracks? available$/i,
    (_m, n) => `共 ${n} 个可用字幕`,
  ],
  [
    /^(\d+)\s+audio tracks? available$/i,
    (_m, n) => `共 ${n} 个可用音轨`,
  ],
  [
    /^(\d+)\s+qualit(?:y|ies) available$/i,
    (_m, n) => `共 ${n} 个可用画质`,
  ],
  [/^Auto\s*\((.+)\)$/i, (_m, inner) => `自动 (${inner})`],
  [/^Resume from\s*(.*)$/i, (_m, rest) => `从上次位置继续播放${rest ? ` ${rest}` : ""}`],
  [/^Aspect:\s*(.+)$/i, (_m, mode) => `画面比例：${ZH_CN_EXACT[mode] ?? mode}`],
  [/^Rotate:\s*(.+)$/i, (_m, deg) => `旋转：${deg}`],
  [/^Subtitle\s+(\d+)$/i, (_m, n) => `字幕 ${n}`],
  [/^Audio\s+(\d+)$/i, (_m, n) => `音轨 ${n}`],
];

export function translateText(text: string, locale: MoviLocale): string {
  if (locale === "en" || !text) return text;
  const trimmed = text.trim();
  if (!trimmed) return text;
  const leading = text.slice(0, text.indexOf(trimmed));
  const trailing = text.slice(text.indexOf(trimmed) + trimmed.length);

  const exact = ZH_CN_EXACT[trimmed];
  if (exact !== undefined) return `${leading}${exact}${trailing}`;

  for (const [re, fmt] of ZH_CN_PATTERNS) {
    const match = trimmed.match(re);
    if (match) {
      return `${leading}${fmt(...match)}${trailing}`;
    }
  }
  return text;
}

const SKIP_SELECTOR = [
  "style",
  "script",
  ".movi-subtitle-overlay",
  ".movi-shaka-text-container",
  ".movi-hls-text-container",
  ".movi-subtitle-renderer-layer",
  ".movi-title-text",
  ".movi-time-display",
  ".movi-osd-time",
  ".movi-chapter-title",
].join(",");

const origTextMap = new WeakMap<Node, string>();
const origAttrMap = new WeakMap<Element, Map<string, string>>();
const LOCALIZED_ATTRS = ["aria-label", "title", "placeholder"] as const;

function shouldSkipElement(el: Element | null): boolean {
  if (!el) return false;
  if (el.localName === "style" || el.localName === "script") return true;
  try {
    return !!el.closest(SKIP_SELECTOR);
  } catch {
    return false;
  }
}

export function localizeNode(node: Node, locale: MoviLocale): void {
  if (node.nodeType === 3 /* Node.TEXT_NODE */) {
    const parent = node.parentElement;
    if (shouldSkipElement(parent)) return;
    const current = node.nodeValue ?? "";
    let source = origTextMap.get(node);
    if (source === undefined) {
      source = current;
      origTextMap.set(node, source);
    } else if (locale === "zh-CN") {
      // If UI code wrote fresh English text into an existing node, adopt it.
      const expectedZh = translateText(source, "zh-CN");
      if (current !== expectedZh && current !== source) {
        source = current;
        origTextMap.set(node, source);
      }
    }
    const target = locale === "en" ? source : translateText(source, locale);
    if (current !== target) {
      node.nodeValue = target;
    }
    return;
  }

  if (node.nodeType === 1 /* Node.ELEMENT_NODE */) {
    const el = node as Element;
    if (shouldSkipElement(el)) return;
    let map = origAttrMap.get(el);
    for (const attr of LOCALIZED_ATTRS) {
      const current = el.getAttribute(attr);
      if (current === null) continue;
      if (!map) {
        map = new Map();
        origAttrMap.set(el, map);
      }
      let source = map.get(attr);
      if (source === undefined) {
        source = current;
        map.set(attr, source);
      } else if (locale === "zh-CN") {
        const expectedZh = translateText(source, "zh-CN");
        if (current !== expectedZh && current !== source) {
          source = current;
          map.set(attr, source);
        }
      }
      const target = locale === "en" ? source : translateText(source, locale);
      if (current !== target) {
        el.setAttribute(attr, target);
      }
    }
  }

  for (let child = node.firstChild; child; child = child.nextSibling) {
    localizeNode(child, locale);
  }
}
