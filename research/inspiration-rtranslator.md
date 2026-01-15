# RTranslator Deep Dive - Inspiration & Learnings

Source: [github.com/niedev/RTranslator](https://github.com/niedev/RTranslator)

---

## Overview

RTranslator is an open-source, offline, real-time translation app for Android. It's the closest existing implementation to what we're building.

**Key Difference**: RTranslator is Android-only (C++/Java). Our React Native approach enables cross-platform (iOS + Android).

---

## Tech Stack

| Component | Technology | Details |
|-----------|------------|---------|
| Language | C++ (85%), Java (12.6%) | Native Android with NDK |
| STT | Whisper-Small-244M | With KV-cache optimization |
| Translation | NLLB-Distilled-600M | With KV-cache optimization |
| TTS | Android System TTS | Google TTS recommended |
| Inference | ONNX Runtime | On-device acceleration |
| Tokenization | SentencePiece | For NLLB input |
| Language Detection | ML Kit | For WalkieTalkie mode |
| Bluetooth | BluetoothCommunicator | Custom BLE library |

---

## Model Optimization Techniques

### The Problem
Running full models on mobile causes:
- High RAM usage (2.5GB+ for NLLB, 1.4GB for Whisper)
- Slow execution (8+ seconds for translation)
- Duplicate weight loading at runtime

### Their Solution: Model Splitting + Quantization

#### NLLB Split into 4 ONNX Files:
```
┌─────────────────────────────────────────────────────┐
│  1. NLLB_embed_and_lm_head.onnx                     │
│     - Combined embedding + language model head      │
│     - Avoids duplicate matrix loading               │
├─────────────────────────────────────────────────────┤
│  2. NLLB_encoder.onnx                               │
│     - Processes input sequences                     │
│     - Outputs encoder KV-cache                      │
├─────────────────────────────────────────────────────┤
│  3. NLLB_decoder.onnx                               │
│     - Decoder with past (KV-cache support)          │
│     - Runs iteratively until EOS token              │
├─────────────────────────────────────────────────────┤
│  4. NLLB_cache_initializer.onnx                     │
│     - Generates encoder KV-cache                    │
│     - Eliminates decoder-without-past variant       │
└─────────────────────────────────────────────────────┘
```

#### Quantization:
- INT8 quantization (partial - excludes some weights)
- "Almost zero quality loss" according to developer
- For INT4: Use ONNX Runtime's built-in quantization method

### Results

| Model | Baseline RAM | Optimized RAM | Improvement |
|-------|--------------|---------------|-------------|
| NLLB-600M | 2.5 GB | 1.3 GB | **1.9x** |
| Whisper-Small | 1.4 GB | 0.9 GB | **1.5x** |

| Model | Baseline Speed | Optimized Speed | Improvement |
|-------|----------------|-----------------|-------------|
| NLLB (75 tokens) | 8 seconds | 2 seconds | **4x** |
| Whisper (11s audio) | 1.9 seconds | 1.6 seconds | **1.2x** |

**Low-RAM Mode**: Whisper can run at 0.5 GB with 2.1s execution (for phones <8GB RAM)

---

## Inference Pipeline

```
Input Audio
    │
    ▼
┌──────────────────┐
│   Whisper STT    │  ← 1.6s for 11s audio
│   (ONNX)         │
└────────┬─────────┘
         │ Text
         ▼
┌──────────────────┐
│  SentencePiece   │  ← Tokenization
│  Tokenizer       │
└────────┬─────────┘
         │ Tokens
         ▼
┌──────────────────┐
│  NLLB Embed      │
│  (embed_and_lm)  │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  NLLB Encoder    │
└────────┬─────────┘
         │ Encoder KV-cache
         ▼
┌──────────────────┐
│  Cache Init      │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  NLLB Decoder    │  ← Loops until EOS
│  (with KV-cache) │     ~2s for 75 tokens
└────────┬─────────┘
         │ Translated text
         ▼
┌──────────────────┐
│  System TTS      │
└──────────────────┘
         │
         ▼
    Audio Output
```

---

## Operating Modes

### 1. Conversation Mode
- Two phones connect via Bluetooth LE
- Bidirectional real-time translation
- Works with Bluetooth headsets
- Multiple simultaneous connections supported
- Works in background with screen off

### 2. WalkieTalkie Mode
- Single phone operation
- Listens for both languages simultaneously
- Auto-detects which language is being spoken (ML Kit)
- Translates and speaks, then resumes listening
- No Bluetooth headset support

### 3. Text Translation
- Basic text input/output translation
- Same NLLB model

---

## Hardware Requirements

- **Minimum RAM**: 6 GB recommended
- **CPU**: "Fast enough CPU" (no specific benchmark)
- **Storage**: 1.2 GB for models (downloaded on first launch)
- **Android Version**: Not specified in README

---

## Language Support

### High-Quality (31 languages)
Arabic, Bulgarian, Catalan, Chinese, Croatian, Czech, Danish, Dutch, English, Finnish, French, Galician, German, Greek, Italian, Japanese, Korean, Macedonian, Polish, Portuguese, Romanian, Russian, Slovak, Spanish, Swedish, Tamil, Thai, Turkish, Ukrainian, Urdu, Vietnamese

### Lower-Quality (45+ additional)
Afrikaans, Amharic, Bengali, Georgian, Hindi, Hungarian, Lithuanian, and others

*Quality depends on NLLB training data for each language pair*

---

## Bluetooth Implementation

Uses custom [BluetoothCommunicator](https://github.com/niccolofc/bluetooth_communicator) library for:
- Device discovery
- BLE connections
- Data exchange between paired devices

**Known Issues** (from GitHub issues):
- Device discovery problems on some devices
- Occasional BLE false negatives
- TTS failures for certain languages

---

## Key Learnings for Our App

### What to Adopt

1. **Model Splitting Strategy**
   - Split models into functional components
   - Avoid duplicate weight loading
   - Implement KV-cache for iterative decoding

2. **Quantization Approach**
   - INT8 with selective exclusion
   - Use Optimum for ONNX conversion
   - ONNX Runtime for inference

3. **Dual Mode Design**
   - Conversation mode (two phones)
   - WalkieTalkie mode (single phone)
   - Good UX for different scenarios

4. **Background Operation**
   - Works with screen off
   - Essential for natural conversation

### What to Improve

1. **Cross-Platform**
   - RTranslator is Android-only
   - React Native gives us iOS + Android

2. **Model Options**
   - They're locked to NLLB-600M
   - We could offer model selection (quality vs speed)

3. **Bluetooth Reliability**
   - Their BLE has known issues
   - Consider Google Nearby Messages as alternative

4. **TTS Quality**
   - They rely on system TTS
   - We could integrate neural TTS for better quality

---

## Conversion Tools

To convert models to ONNX (from [Discussion #90](https://github.com/niedev/RTranslator/discussions/90)):

```bash
# Use Hugging Face Optimum for conversion
pip install optimum[onnxruntime]

# Convert with KV-cache support enabled
optimum-cli export onnx \
  --model facebook/nllb-200-distilled-600M \
  --task text2text-generation-with-past \
  nllb-onnx/
```

For INT4 quantization:
- Use ONNX Runtime's built-in quantization
- Recent addition to their toolkit

---

## Performance Targets (Based on RTranslator)

| Stage | RTranslator | Our Target |
|-------|-------------|------------|
| STT (11s audio) | 1.6s | <1.5s (with ANE) |
| Translation (75 tokens) | 2s | <1.5s |
| TTS | System dependent | <0.5s |
| **Total** | ~4s | **<3s** |

With Apple Neural Engine on iOS, we may achieve better performance than their Android-only implementation.

---

## Open Questions

1. Can we use llama.rn with NLLB, or do we need custom ONNX bindings?
2. How does whisper.rn compare to their custom Whisper ONNX?
3. Should we build custom native modules for ONNX Runtime?
4. Is their BluetoothCommunicator library usable from React Native?

---

## Next Steps

1. **Benchmark whisper.rn** against RTranslator's Whisper performance
2. **Investigate NLLB integration** via ONNX in React Native
3. **Test Google Nearby Messages** as alternative to custom BLE
4. **Prototype single-phone mode** first (simpler, no pairing)

---

## Sources

- [RTranslator GitHub](https://github.com/niedev/RTranslator)
- [RTranslator v2.00 README](https://github.com/niedev/RTranslator/blob/v2.00/README.md)
- [ONNX Conversion Discussion](https://github.com/niedev/RTranslator/discussions/90)
- [BluetoothCommunicator](https://github.com/niccolofc/bluetooth_communicator)
