# Latency Optimization Solutions

## Target Latency

From research on [real-time voice agents](https://cresta.com/blog/engineering-for-real-time-voice-agent-latency):

- **Golden target**: 800ms total for voice-to-voice interactions
- **Acceptable**: 1-2 seconds for real-time subtitling/interpreting
- **Breaking point**: >2 seconds disrupts conversational flow

## Latency Budget Breakdown

```
┌────────────────────────────────────────────────────┐
│ Component          │ Target    │ Optimized        │
├────────────────────┼───────────┼──────────────────┤
│ Mic capture        │ 50ms      │ 30ms (streaming) │
│ VAD processing     │ 30ms      │ 10ms (Silero)    │
│ STT (Whisper)      │ 200-500ms │ 100-200ms (ANE)  │
│ Translation        │ 200-500ms │ 100-300ms (quant)│
│ TTS generation     │ 100-300ms │ 50-100ms (stream)│
│ Audio playback     │ 50ms      │ 30ms             │
├────────────────────┼───────────┼──────────────────┤
│ TOTAL              │ 630-1430ms│ 320-670ms        │
└────────────────────────────────────────────────────┘
```

## Optimization Techniques

### 1. Streaming Architecture

Don't wait for complete sentences - process incrementally:

```
Audio chunk → Partial STT → Partial Translation → Streaming TTS
     ↓              ↓              ↓                    ↓
  [30ms]        [ongoing]      [ongoing]           [speaking]
```

From [latency research](https://translated.com/resources/latency-optimization-in-translation-real-time-performance):
- Streaming generation with buffer streamer classes
- Regex-based punctuation detection for sentence segmentation
- Thread-safe queues for pipeline stages

### 2. Hardware Acceleration

#### Apple Neural Engine (ANE)
- whisper.cpp Core ML: 3x+ faster than CPU-only
- [WhisperKit](https://arxiv.org/html/2507.10860v1): Optimized for Apple Silicon
- Available on all iOS 17+ devices

#### Android NPU
- Qualcomm Snapdragon NPUs
- MediaTek Dimensity NPUs
- NNAPI for hardware abstraction

### 3. Model Quantization

From [MLCommons benchmarks](https://mlcommons.org/2025/09/whisper-inferencev5-1/):

| Precision | Latency Reduction | Quality Impact |
|-----------|-------------------|----------------|
| FP32      | Baseline          | Best           |
| FP16      | ~20%              | Negligible     |
| INT8      | ~30%              | Minimal        |
| INT4      | ~40%              | 1-2% degradation|

### 4. Model Selection

#### For STT
- **Whisper Turbo**: 6x faster than Large V3
- **Whisper Small**: Good balance for mobile
- **Whisper Tiny**: Fastest, lower accuracy

#### For Translation
- Smaller, specialized models (M2M-100-418M)
- Avoid general LLMs if translation-only needed
- CTranslate2 optimized inference

### 5. Streaming TTS

From [TTS pipeline research](https://www.emergentmind.com/topics/latency-aware-text-to-speech-tts-pipeline):
- Process each word/phrase as it arrives
- Time-to-first-audio: <50ms with modern vocoders
- Interleave text encoding and waveform generation

## Pipeline Architecture

### Sequential (Naive)
```
[───STT───][───Translate───][───TTS───]
Total: 600-1400ms
```

### Streaming (Optimized)
```
[STT─────────────────────────]
    [Translate───────────────]
        [TTS─────────────────]
                        ↓
                First audio at ~300ms
```

### Implementation Pattern

```javascript
// Pseudo-code for streaming pipeline
audioStream
  .pipe(vadFilter)           // Filter silence
  .pipe(sttStreaming)        // Emit partial transcripts
  .pipe(translationStreaming) // Translate phrases
  .pipe(ttsStreaming)        // Speak immediately
```

## Device Performance Variance

From [mobile LLM benchmarks](https://arxiv.org/html/2410.03613v1):

| Device Tier | Expected Performance |
|-------------|---------------------|
| Flagship (iPhone 15 Pro, S24 Ultra) | Target latency achievable |
| Mid-range (iPhone 13, Pixel 7) | 1.5-2x target |
| Budget | May exceed 2 second threshold |

### Adaptive Quality
- Detect device capability at startup
- Use smaller models on slower devices
- Provide quality vs speed toggle

## Thermal Considerations

Sustained inference causes thermal throttling:
- Monitor device temperature
- Reduce model precision when hot
- Add brief cooldown pauses if needed

## Practical Recommendations

### MVP
1. Use Whisper Small + quantization
2. Native platform TTS (lowest latency)
3. Sequential pipeline with <1.5s target
4. Require flagship/recent devices initially

### Optimized Version
1. Implement streaming pipeline
2. Add Neural Engine / NPU acceleration
3. Adaptive model selection based on device
4. Target sub-800ms latency

## Sources
- [Translated: Latency Optimization](https://translated.com/resources/latency-optimization-in-translation-real-time-performance)
- [Cresta: Voice Agent Latency](https://cresta.com/blog/engineering-for-real-time-voice-agent-latency)
- [Google: Real-time Speech-to-Speech Translation](https://research.google/blog/real-time-speech-to-speech-translation/)
- [arxiv: Low-Latency Voice Agents](https://arxiv.org/html/2508.04721v1)
- [WhisperFlow Paper](https://arxiv.org/pdf/2412.11272)
- [Mobile LLM Performance Study](https://arxiv.org/html/2410.03613v1)
