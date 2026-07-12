# macOS: Electron Desktop vs. Native App

On macOS there are two host applications to choose from:

- **Electron Desktop** (`desktop/`) — the cross-platform app, also available on Windows and Linux.
- **Native macOS** (`macos/`) — a single-binary Swift/AppKit app, macOS only.

Both drive the same NanoKVM-USB hardware (HDMI capture + serial keyboard/mouse
over CH340). This document compares what each one offers so you can pick the
right one.

## Rule of thumb

- **Native** — best day-to-day macOS driver: lightest, instant launch, audio
  pass-through, screenshots, HEVC recording, battery-friendly background mode.
- **Electron** — when you need cross-platform, a localized UI, an on-screen
  keyboard, custom shortcuts, or the sharpness/scale controls.

## Shared features

Both apps provide:

- Live USB video capture with device + resolution selection
- Uncompressed / raw capture (avoids MJPEG softness) — native picks the
  AVFoundation format (YUY2 / NV12); Electron has the "uncompressed capture
  mode" toggle
- Serial (CH340) HID control of the target's keyboard and mouse
- Mouse in both **absolute** and **relative** modes
- Scroll direction + speed
- Mouse jiggler
- Paste clipboard text to the target
- Video recording to a file
- Fullscreen

## Electron Desktop only

| Feature | Notes |
| --- | --- |
| Cross-platform | Windows (DirectShow) + Linux (V4L2) + macOS |
| 11 UI languages | en, zh, ja, ko, de, ru, nl, pl, pt-br, be, zh-tw |
| On-screen virtual keyboard | |
| Custom shortcut recorder | define your own key combos |
| Image scale + sharpness slider | post-process sharpening |
| Theme / appearance settings | light / dark UI |
| Auto-update | via electron-updater |
| Mouse side-buttons via Logi Options+ | native hook (`mouse_hook.node`) |
| Reset / About panels | |

## Native macOS only

| Feature | Notes                                                                             |
| --- |-----------------------------------------------------------------------------------|
| Audio pass-through | real CoreAudio routing: USB capture audio → Mac speakers, with mute + device pick |
| Screenshot | PNG / JPEG / **HEIC** + quality setting (Electron has no screenshot)              |
| Recording codec choice | HEVC or H.264 → `.mov` (Electron records fixed VP8 → `.webm`)                     |
| Background refresh / power saving | freezes the frame and stops the session when unfocused, waking on an interval     |
| Preset shortcut buttons | Ctrl+Alt+Del, Win+Tab, Alt+F4, Ctrl+Esc, Release-All                              |
| Cursor hide/show |                                                                                   |
| Native side-button support | extra mouse buttons via `NSEvent`, no Logi hook needed                            |
| Tiny footprint / instant launch | one Swift binary, under 1.5 MB & low RAM vs Electron's ~374 MB bundle             |

## Same feature, different implementation

- **Rendering** — native uses `AVCaptureVideoPreviewLayer` (GPU, zero-copy,
  always sharp); Electron draws frames to a canvas / YUV renderer with optional
  sharpening (more flexible, heavier).
- **Recording format** — native `.mov` (HEVC / H.264, small and Mac-friendly)
  vs Electron `.webm` (VP8, web-friendly).
- **Keyboard mapping** — both use fixed HID scancode maps (effectively US
  layout); the keyboard-layout selector lives only in the browser build.
