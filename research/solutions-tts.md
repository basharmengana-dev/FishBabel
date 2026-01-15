# Text-to-Speech Solutions

## Option 1: react-native-tts (Native Engines)

[react-native-tts](https://github.com/ak1394/react-native-tts) - Uses platform native TTS engines.

### Features
- Works on iOS, Android, and Windows
- Some voices work offline
- Simple API
- Relies on system-installed voices

### Limitations
- Voice quality depends on platform
- May sound robotic compared to neural TTS
- Limited voice customization

## Option 2: Callstack Apple AI SDK

[On-Device TTS with AI SDK](https://www.callstack.com/blog/on-device-text-to-speech-on-apple-devices-with-ai-sdk)

### Features
- Runs entirely on-device
- System-managed language models
- Multiple language support
- Part of comprehensive React Native AI toolkit
- **iOS only** (Android equivalent in development)

### Benefits
- Higher quality than traditional TTS
- No network dependency
- Privacy-focused

## Option 3: Streaming TTS (AI-Generated)

[react-native-ai-stream-to-tts](https://github.com/fkesheh/react-native-ai-stream-to-tts)

### Features
- Streams AI-generated text directly to TTS
- Based on react-native-tts and react-native-vosk
- Real-time streaming support

### Use Case
- When translation produces text incrementally
- Reduces perceived latency by speaking as text arrives

## Option 4: Cloud-Based (Fallback)

For highest quality, cloud options include:
- Google Cloud Text-to-Speech (WaveNet voices)
- Amazon Polly
- OpenAI TTS

### Trade-offs
- Best voice quality
- Requires internet
- Adds latency
- Privacy concerns

## Latency Optimization Techniques

From [latency research](https://arxiv.org/html/2508.04721v1):

### Streaming TTS Architecture
- Process each linguistic segment as it arrives
- Segment at word, phrase, or phoneme level
- Stream through text frontend → acoustic model → vocoder

### Time-to-First-Audio
- Modern neural vocoders: sub-50ms time-to-first-audio
- Interleave text encoding and waveform generation

### Practical Target
- TTS generation: 100-300ms
- With streaming: can overlap with translation

## Recommendation

**Primary**: react-native-tts for cross-platform support
- Simple, works offline
- Acceptable quality for MVP

**Enhanced iOS**: Callstack AI SDK when available
- Better voice quality
- On-device neural TTS

**Streaming approach**: Implement streaming TTS
- Start speaking before full translation completes
- Reduces perceived latency significantly

## Voice Quality vs Latency Trade-off

| Approach | Quality | Latency | Offline |
|----------|---------|---------|---------|
| Native TTS | Medium | Low | Yes |
| Neural on-device | High | Medium | Yes |
| Cloud (WaveNet) | Highest | High | No |
| Streaming native | Medium | Lowest | Yes |

## Sources
- [react-native-tts npm](https://www.npmjs.com/package/react-native-tts)
- [react-native-tts GitHub](https://github.com/ak1394/react-native-tts)
- [Callstack AI SDK Blog](https://www.callstack.com/blog/on-device-text-to-speech-on-apple-devices-with-ai-sdk)
- [Netguru TTS Comparison](https://www.netguru.com/blog/react-native-text-to-speech)
- [Streaming AI to TTS GitHub](https://github.com/fkesheh/react-native-ai-stream-to-tts)
