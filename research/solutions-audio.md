# Audio Handling & VAD Solutions

## Voice Activity Detection (VAD)

### Silero VAD

[Silero VAD](https://github.com/snakers4/silero-vad) - Pre-trained enterprise-grade Voice Activity Detector.

#### Features
- Trained on 6000+ languages
- Performs well across domains, background noise levels, and quality
- MIT license - no telemetry, keys, registration, or vendor lock
- Suitable for IoT/edge/mobile use cases

#### Performance
- One audio chunk (30+ ms) takes <1ms on single CPU thread
- ONNX runtime can run 4-5x faster with batching/GPU

#### Mobile Implementations
- **Android**: [android-vad](https://github.com/gkonovalov/android-vad) supports WebRTC VAD, Silero VAD DNN, and Yamnet VAD
- **Browser**: [ricky0123/vad](https://github.com/ricky0123/vad) runs Silero via ONNX Runtime Web
- **Node.js**: [avr-vad](https://github.com/agentvoiceresponse/avr-vad) for server-side

#### React Native Integration
No dedicated React Native package exists. Options:
1. Create native module bridging to android-vad / iOS equivalent
2. Use WebView with browser-based VAD
3. Build custom ONNX Runtime bindings

### Built-in VAD in whisper.rn
whisper.rn includes Silero VAD integration - **recommended approach** since you're already using it for STT.

### Alternative: WebRTC VAD
- Lighter weight than Silero
- Lower accuracy
- Built into many communication libraries

### 2025 VAD Comparison

From [Picovoice analysis](https://picovoice.ai/blog/best-voice-activity-detection-vad-2025/):

| VAD | Accuracy | Size | Power Usage |
|-----|----------|------|-------------|
| WebRTC | Lower | Small | Low |
| Silero | High | Medium | Higher (ONNX dependency) |
| Cobra | High | Small | Low |

## Audio Pipeline Architecture

### Echo Cancellation

For speaker mode (no headphones):
- Use platform AEC (Acoustic Echo Cancellation)
- iOS: AVAudioSession with appropriate category
- Android: AudioManager with STREAM_VOICE_CALL

### Source Separation

Distinguish "other person speaking" from:
- Background noise
- Own TTS output
- Environmental sounds

**Approaches**:
1. **Headphone requirement**: Simplest - mic doesn't pick up TTS
2. **Audio fingerprinting**: Filter out known TTS output
3. **Directional audio**: Some devices support beamforming

### Turn-Taking Detection

When one person stops and another should respond:
- Use VAD silence detection (300-500ms threshold)
- Detect end-of-sentence patterns
- Visual indicator for "your turn"

### Duplex Audio Handling

Simultaneous input/output streams:
```
┌─────────────────────────────────────────┐
│  Microphone Input                       │
│    ↓                                    │
│  VAD → Filter → STT Buffer              │
│                                         │
│  TTS Audio → Headphone Output           │
└─────────────────────────────────────────┘
```

React Native audio libraries:
- [expo-av](https://docs.expo.dev/versions/latest/sdk/audio/) - Recording and playback
- [react-native-audio-api](https://github.com/software-mansion/react-native-audio-api) - Low-level audio control

## Recommendation

### MVP Approach
1. **Require headphones** - eliminates echo/feedback complexity
2. **Use whisper.rn's built-in VAD** - already integrated
3. **Simple turn-taking** - VAD detects speech end, visual cue to respond

### Future Enhancements
1. Add speaker mode with AEC
2. Implement audio fingerprint filtering
3. More sophisticated turn-taking with interruption handling

## Sources
- [Silero VAD GitHub](https://github.com/snakers4/silero-vad)
- [Android VAD Library](https://github.com/gkonovalov/android-vad)
- [Browser VAD](https://github.com/ricky0123/vad)
- [Picovoice VAD Guide](https://picovoice.ai/blog/complete-guide-voice-activity-detection-vad/)
- [Picovoice VAD Comparison 2025](https://picovoice.ai/blog/best-voice-activity-detection-vad-2025/)
