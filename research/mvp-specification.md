# FishBabel MVP Specification

**Version**: 1.0
**Date**: January 2026
**Status**: Planned (Not Yet Implemented)

---

## Executive Summary

FishBabel is a real-time translation app that enables users to speak in one language and hear the translation spoken back through their headphones. The MVP focuses on a single-phone "WalkieTalkie" mode with push-to-talk interaction, operating completely offline using on-device AI models.

---

## MVP Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Mode | WalkieTalkie (single phone) | Simplest starting point, no pairing complexity |
| Translation Engine | General LLM via llama.rn | Flexible, good React Native integration |
| Language Pair | English ↔ Swedish | User requirement |
| Platforms | iOS + Android | Cross-platform from day 1 |
| Audio Output | Headphones required | Avoids echo/feedback issues |
| Input Method | Push-to-talk (hold to record) | Simplest UX, no VAD needed |
| Latency Target | <3 seconds end-to-end | Acceptable for MVP |
| Network | Fully offline | Privacy, works anywhere |

---

## Tech Stack

| Component | Library | Model/Details |
|-----------|---------|---------------|
| Framework | React Native (New Architecture) | v0.76+ required for llama.rn |
| Speech-to-Text | [whisper.rn](https://github.com/mybigday/whisper.rn) | Whisper Small (~244MB) |
| Translation | [llama.rn](https://github.com/mybigday/llama.rn) | Llama 3.2 1B Instruct Q4 (~700MB) |
| Text-to-Speech | [react-native-tts](https://github.com/ak1394/react-native-tts) | Native platform engines |

### Why This Stack?

**whisper.rn**:
- React Native binding for whisper.cpp
- Core ML acceleration on iOS (3x faster)
- Built-in support for multiple languages
- Proven in production apps

**llama.rn**:
- React Native binding for llama.cpp
- Supports GGUF model format
- GPU acceleration on supported Android devices
- Flexible - can use different models

**react-native-tts**:
- Uses native platform TTS engines
- Works offline
- Simple, reliable
- Good language support

---

## Features

### In Scope (MVP)

1. **Language Selector**
   - Toggle between English → Swedish and Swedish → English
   - Persist selection across sessions

2. **Push-to-Talk Button**
   - Hold to start recording
   - Release to process
   - Visual feedback (recording indicator)
   - Haptic feedback on press/release

3. **Transcription Display**
   - Show recognized text in source language
   - Display after STT completes

4. **Translation Display**
   - Show translated text in target language
   - Display after translation completes

5. **Audio Playback**
   - Speak translation through headphones
   - Use appropriate voice for target language

6. **Processing Indicator**
   - Show "Processing..." during STT/translation
   - Clear visual state transitions

### Out of Scope (Future Versions)

- Device pairing / two-phone conversation mode
- Voice Activity Detection (auto-detect speech end)
- Background operation (screen off)
- Streaming/incremental translation
- Conversation history
- Model selection / quality toggle
- Additional language pairs
- Cloud fallback for translation
- Offline model updates

---

## User Flow

```
┌─────────────────────────────────────────────────────────────┐
│                        APP LAUNCH                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   FIRST LAUNCH ONLY:                        │
│               Download models (~1GB total)                  │
│                  Show download progress                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                       HOME SCREEN                           │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         [ English → Swedish ]  ⇄                    │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│                    Transcription:                           │
│                    ─────────────                            │
│                    (empty)                                  │
│                                                             │
│                    Translation:                             │
│                    ───────────                              │
│                    (empty)                                  │
│                                                             │
│                  ┌─────────────┐                            │
│                  │             │                            │
│                  │    TALK     │  ← Hold to record          │
│                  │             │                            │
│                  └─────────────┘                            │
└─────────────────────────────────────────────────────────────┘
                              │
                    User holds button
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      RECORDING STATE                        │
│                                                             │
│                  ┌─────────────┐                            │
│                  │  🔴         │                            │
│                  │  RECORDING  │  ← Visual feedback         │
│                  │             │                            │
│                  └─────────────┘                            │
│                                                             │
│            User speaks: "Hello, how are you?"               │
└─────────────────────────────────────────────────────────────┘
                              │
                    User releases button
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    PROCESSING STATE                         │
│                                                             │
│                    Processing...                            │
│                    ──────────────                           │
│                    [████████░░░░░░] STT                     │
│                                                             │
│                  ┌─────────────┐                            │
│                  │             │                            │
│                  │    TALK     │  ← Disabled during process │
│                  │             │                            │
│                  └─────────────┘                            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      RESULT STATE                           │
│                                                             │
│                    Transcription:                           │
│                    ─────────────                            │
│                    "Hello, how are you?"                    │
│                                                             │
│                    Translation:                             │
│                    ───────────                              │
│                    "Hej, hur mår du?"                       │
│                                                             │
│                    🔊 Playing audio...                      │
│                                                             │
│                  ┌─────────────┐                            │
│                  │             │                            │
│                  │    TALK     │  ← Ready for next input    │
│                  │             │                            │
│                  └─────────────┘                            │
└─────────────────────────────────────────────────────────────┘
```

---

## Implementation Phases

### Phase 1: Project Setup
**Goal**: Working React Native project with New Architecture

**Tasks**:
1. Create React Native project (0.76+)
2. Enable New Architecture (iOS + Android)
3. Configure iOS: Extended Virtual Addressing for large models
4. Configure Android: OpenCL for GPU (if available)
5. Set up basic app structure

**Files**:
- `App.tsx`
- `src/screens/HomeScreen.tsx`

**Verification**: App builds and runs on both platforms

---

### Phase 2: Speech-to-Text Integration
**Goal**: Record audio and transcribe to text

**Tasks**:
1. Install whisper.rn
2. Add microphone permissions
3. Download Whisper Small model
4. Implement recording on button press
5. Transcribe on button release
6. Test accuracy for English and Swedish

**Files**:
- `src/services/speechToText.ts`
- `src/hooks/useTranscription.ts`

**Verification**: Speak English/Swedish, see correct transcription

---

### Phase 3: Translation Integration
**Goal**: Translate text between English and Swedish

**Tasks**:
1. Install llama.rn
2. Download Llama 3.2 1B GGUF model
3. Create translation prompt template
4. Implement translation service
5. Test quality both directions

**Files**:
- `src/services/translation.ts`
- `src/hooks/useTranslation.ts`

**Verification**: Input English text, get Swedish translation (and vice versa)

---

### Phase 4: Text-to-Speech Integration
**Goal**: Speak translated text aloud

**Tasks**:
1. Install react-native-tts
2. Configure English and Swedish voices
3. Implement speech service
4. Handle completion callbacks

**Files**:
- `src/services/textToSpeech.ts`
- `src/hooks/useSpeech.ts`

**Verification**: Pass text, hear spoken audio in correct language

---

### Phase 5: Pipeline Integration
**Goal**: Wire everything together

**Tasks**:
1. Create translation pipeline (STT → Translate → TTS)
2. Build TalkButton component
3. Build LanguageSelector component
4. Build TranscriptDisplay component
5. Complete HomeScreen UI
6. Add loading states and error handling
7. Measure latency

**Files**:
- `src/services/translationPipeline.ts`
- `src/components/TalkButton.tsx`
- `src/components/LanguageSelector.tsx`
- `src/components/TranscriptDisplay.tsx`
- `src/screens/HomeScreen.tsx` (complete)

**Verification**: Full end-to-end flow works

---

### Phase 6: Testing & Polish
**Goal**: Production-ready MVP

**Tasks**:
1. Test on physical iOS device
2. Test on physical Android device
3. Measure and optimize latency
4. Add visual polish (animations)
5. Add haptic feedback
6. Handle edge cases

**Verification**: Meets all success criteria

---

## Project Structure

```
fishbabel/
├── App.tsx                          # Root component
├── src/
│   ├── screens/
│   │   └── HomeScreen.tsx           # Main translation UI
│   ├── services/
│   │   ├── speechToText.ts          # Whisper integration
│   │   ├── translation.ts           # LLM integration
│   │   ├── textToSpeech.ts          # TTS integration
│   │   └── translationPipeline.ts   # Orchestration
│   ├── hooks/
│   │   ├── useTranscription.ts      # STT hook
│   │   ├── useTranslation.ts        # Translation hook
│   │   └── useSpeech.ts             # TTS hook
│   └── components/
│       ├── TalkButton.tsx           # Push-to-talk button
│       ├── TranscriptDisplay.tsx    # Text display
│       └── LanguageSelector.tsx     # Language picker
├── models/                          # Downloaded at runtime
├── ios/                             # iOS native code
├── android/                         # Android native code
└── package.json
```

---

## Model Requirements

| Model | Size | Source | Purpose |
|-------|------|--------|---------|
| Whisper Small | ~244MB | Hugging Face | Speech recognition |
| Llama 3.2 1B Q4 | ~700MB | Hugging Face | Translation |

**Total storage**: ~1GB
**RAM requirement**: ~4GB (based on RTranslator benchmarks)
**Download**: On first launch, with progress indicator

---

## Success Criteria

| Criteria | Target | How to Measure |
|----------|--------|----------------|
| Transcription accuracy | >90% | Compare STT output to spoken input |
| Translation quality | Understandable | Native speaker verification |
| End-to-end latency | <3 seconds | Measure from button release to audio start |
| Offline capability | 100% | Test with airplane mode |
| Platform support | iOS + Android | Test on both physical devices |

---

## Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| LLM translation quality poor for Swedish | Medium | High | Test early (Phase 3), try alternative models |
| Latency exceeds 3s target | Medium | Medium | Use smaller/quantized models, defer streaming |
| Model download too large | Low | Medium | Host models externally, show progress |
| whisper.rn Android performance | High | Medium | Use known workarounds from research |
| Button UX not intuitive | Low | Low | Add visual/haptic feedback |

---

## Future Roadmap (Post-MVP)

### v1.1: Enhanced UX
- Voice Activity Detection (auto-detect speech end)
- Conversation history
- Settings screen

### v1.2: Two-Phone Mode
- Device pairing via Google Nearby Messages
- Bidirectional conversation mode
- Background operation

### v1.3: More Languages
- Additional language pairs
- Model selection (quality vs speed)

### v2.0: Streaming
- Real-time streaming translation
- Incremental TTS
- Sub-1s latency target

---

## References

- [Research Summary](./summary.md)
- [RTranslator Inspiration](./inspiration-rtranslator.md)
- [STT Solutions](./solutions-stt.md)
- [Translation Solutions](./solutions-translation.md)
- [TTS Solutions](./solutions-tts.md)
- [Latency Solutions](./solutions-latency.md)
