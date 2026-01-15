# Technical Challenges

## 1. On-Device Speech-to-Text (STT)

### The Problem
Converting spoken audio to text must happen locally on a mobile device. Cloud-based solutions (Google Speech, AWS Transcribe, Whisper API) offer excellent accuracy but introduce latency, require internet, and raise privacy concerns.

### Specific Concerns
- **Model size**: State-of-the-art STT models like Whisper are 1-2GB+. Mobile devices have limited RAM and storage
- **Accuracy across accents**: Local models may struggle with non-native speakers, regional accents, or dialects
- **Language coverage**: Need models that support diverse language pairs, not just English-centric
- **Real-time streaming**: Batch transcription adds delay; need streaming word-by-word output
- **Background noise handling**: Real-world environments (cafes, streets) are noisy

### Questions to Research
- What on-device STT solutions exist for React Native/mobile?
- How does Whisper perform on mobile? Are there optimized variants?
- What are the accuracy/speed tradeoffs for smaller models?

---

## 2. On-Device Translation (LLM)

### The Problem
Translating transcribed text requires either a dedicated translation model or a general-purpose LLM. Running this locally on a phone is computationally expensive.

### Specific Concerns
- **Model selection**: General LLMs (Llama, Mistral) vs specialized translation models (NLLB, M2M-100)
- **Quantization**: 4-bit/8-bit quantization reduces size but may hurt translation quality
- **Memory constraints**: iPhones have 4-6GB RAM; Android varies widely (3-12GB)
- **Inference speed**: Need translation in <500ms for natural conversation
- **Context handling**: Should the model have conversation context for better translations?
- **Language pair quality**: Some pairs (EN-ES) are well-supported; others (Swahili-Korean) may be poor

### Questions to Research
- What local LLM frameworks work on React Native (llama.cpp, MLC-LLM, etc.)?
- Are specialized translation models better than general LLMs for this use case?
- What's the current state of on-device LLM inference on mobile?

---

## 3. Text-to-Speech (TTS)

### The Problem
The translated text must be spoken aloud in the target language with natural-sounding voice and appropriate prosody.

### Specific Concerns
- **Voice quality**: Robotic voices are fatiguing in extended conversations
- **Language support**: Need natural voices for many languages
- **Speed control**: TTS should match natural speaking pace
- **Emotional tone**: Preserving sentiment (questions, exclamations) in output
- **On-device vs cloud**: Same tradeoffs as STT

### Questions to Research
- What on-device TTS options exist for React Native?
- How do platform-native TTS engines (iOS/Android) compare to third-party?
- Are there neural TTS models that run locally?

---

## 4. Audio Pipeline & Feedback Prevention

### The Problem
Each user is simultaneously:
1. Capturing audio from their microphone (hearing the other person speak)
2. Playing audio through their headphones (hearing the translation)

This creates potential for acoustic feedback and signal confusion.

### Specific Concerns
- **Echo cancellation**: If using speakers instead of headphones, the mic picks up TTS output
- **Source separation**: Distinguishing between "other person speaking" vs ambient noise
- **Turn-taking detection**: Knowing when one person stops and the other should respond
- **Duplex audio**: Handling simultaneous input/output streams
- **Headphone requirement**: Can we relax this with good enough audio processing?

### Questions to Research
- How do existing interpreter apps handle audio isolation?
- What voice activity detection (VAD) libraries work on mobile?
- Can we use audio fingerprinting to filter out our own TTS output?

---

## 5. End-to-End Latency

### The Problem
For natural conversation, the total pipeline latency must feel instantaneous. Delays over 1-2 seconds break conversational flow.

### Latency Budget Breakdown
```
Mic capture:        ~50ms
STT processing:     ~200-500ms (depends on model)
Translation:        ~200-500ms (depends on model)
TTS generation:     ~100-300ms
Audio playback:     ~50ms
────────────────────────────
Total:              ~600-1400ms (target: <1000ms)
```

### Specific Concerns
- **Streaming vs batch**: Waiting for complete sentences adds delay
- **Partial results**: Can we start TTS while translation is still processing?
- **Device variance**: Flagship phones vs budget devices have 3-5x performance gap
- **Thermal throttling**: Performance degrades as device heats up

### Questions to Research
- How do real-time translation apps (Google Translate, iTranslate) achieve low latency?
- What streaming STT/translation techniques exist?
- Benchmarks for on-device inference on various phone models?

---

## 6. Device Pairing & Communication

### The Problem
Two phones need to discover each other and establish a reliable communication channel, ideally without internet.

### Specific Concerns
- **Discovery mechanism**: How do users find each other? (Bluetooth, WiFi Direct, QR codes)
- **Connection stability**: Bluetooth can be flaky; WiFi Direct has compatibility issues
- **Data exchange**: What needs to be sent between devices? (Possibly nothing if each processes locally)
- **Reconnection**: Graceful handling of temporary disconnects
- **Cross-platform**: iOS and Android have different networking capabilities

### Questions to Research
- What peer-to-peer frameworks work in React Native?
- Do we actually need device communication, or just initial config sync?
- How do apps like AirDrop, Nearby Share handle discovery?

---

## 7. Power & Thermal Management

### The Problem
Continuous audio capture + LLM inference is extremely battery-intensive. A 30-minute conversation shouldn't drain the battery completely.

### Specific Concerns
- **Battery drain rate**: Estimate power consumption of full pipeline
- **Thermal limits**: Phones throttle CPU/GPU when hot, degrading performance
- **Background processing**: Can we offload to NPU/Neural Engine?
- **Optimization**: Trading accuracy for efficiency when battery is low

### Questions to Research
- What's the power consumption of on-device LLM inference?
- How do we leverage Apple Neural Engine / Android NNAPI?
- Battery optimization strategies for continuous ML workloads?

---

## Next Steps

Research solutions for each challenge using recent (2024-2025) sources, focusing on:
1. React Native compatibility
2. Production-ready solutions (not just research papers)
3. Real-world performance benchmarks
