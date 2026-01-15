# Research Summary

## Recommended Tech Stack

Based on research from late 2025 and 2026, here's the recommended approach:

### Speech-to-Text
**Primary**: [whisper.rn](https://github.com/mybigday/whisper.rn)
- React Native binding for whisper.cpp
- Built-in Silero VAD
- Core ML acceleration on iOS (3x+ faster)
- Use Whisper Small or Turbo for best speed/accuracy balance

**Alternative**: [React Native ExecuTorch](https://docs.swmansion.com/react-native-executorch/)
- Software Mansion's on-device AI toolkit
- Supports Whisper and WhisperMultilingual
- More models available (Qwen 3, Llama 3.2, SmolLM 2)

### Translation
**Option A**: [llama.rn](https://github.com/mybigday/llama.rn) with small LLM
- Flexible, can do more than just translation
- Requires React Native New Architecture (v0.10+)
- GPU support on Qualcomm Adreno 700+

**Option B**: Specialized translation model (NLLB/M2M-100)
- Meta's NLLB: Best quality, 200 languages, but NC license
- M2M-100: Good quality, 100 languages, more permissive
- Reference: RTranslator uses NLLB successfully

### Text-to-Speech
**Primary**: [react-native-tts](https://github.com/ak1394/react-native-tts)
- Uses native platform engines
- Works offline
- Simple, reliable

**Enhanced**: Platform-specific neural TTS
- Callstack AI SDK for iOS
- Android native TTS improving rapidly

### Audio/VAD
- Use whisper.rn's built-in Silero VAD
- Require headphones for MVP (avoids echo issues)
- Platform AEC for future speaker mode

### Device Pairing
**MVP**: No pairing needed
- Each device processes independently
- Users manually select their language

**Future**: [Google Nearby Messages](https://github.com/mrousavy/react-native-google-nearby-messages)
- Automatic discovery
- Cross-platform
- Small payload exchange

---

## Key Reference: RTranslator

[RTranslator](https://github.com/niedev/RTranslator) is an existing open-source app that solves this exact problem:
- Android-only (your React Native app could be cross-platform)
- Uses NLLB + Whisper on-device
- Bluetooth headphone support
- Two-user conversation mode

**Strongly recommend studying their implementation.**

---

## Latency Target

**Goal**: <1 second end-to-end

```
STT:         200-300ms (with ANE/NPU)
Translation: 200-300ms (quantized model)
TTS:         100-200ms (streaming)
─────────────────────────────
Total:       500-800ms (achievable on flagship devices)
```

---

## MVP Architecture

```
┌──────────────────────────────────────────────┐
│                  USER A PHONE                │
├──────────────────────────────────────────────┤
│  Microphone → whisper.rn (STT + VAD)         │
│       ↓                                      │
│  llama.rn / NLLB (Translation)               │
│       ↓                                      │
│  react-native-tts → Headphones               │
└──────────────────────────────────────────────┘

         (No network connection needed)

┌──────────────────────────────────────────────┐
│                  USER B PHONE                │
├──────────────────────────────────────────────┤
│  (Same architecture, different language)     │
└──────────────────────────────────────────────┘
```

---

## Research Files

| File | Contents |
|------|----------|
| [overview.md](./overview.md) | Core concept and vision |
| [user-flow.md](./user-flow.md) | User journey and flow |
| [technical-challenges.md](./technical-challenges.md) | Detailed problem analysis |
| [solutions-stt.md](./solutions-stt.md) | Speech-to-text options |
| [solutions-translation.md](./solutions-translation.md) | Translation/LLM options |
| [solutions-tts.md](./solutions-tts.md) | Text-to-speech options |
| [solutions-audio.md](./solutions-audio.md) | Audio handling and VAD |
| [solutions-pairing.md](./solutions-pairing.md) | Device pairing options |
| [solutions-latency.md](./solutions-latency.md) | Latency optimization |
| [reference-apps.md](./reference-apps.md) | Competitive analysis |

---

## Next Steps

1. **Study RTranslator** - Their code is open source and solves the same problem
2. **Prototype STT** - Get whisper.rn working with basic transcription
3. **Prototype Translation** - Test llama.rn or NLLB with sample sentences
4. **Measure Latency** - Benchmark on target devices
5. **Build MVP** - Simple two-language flow without pairing
