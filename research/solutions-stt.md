# Speech-to-Text Solutions

## Recommended: whisper.rn

[whisper.rn](https://github.com/mybigday/whisper.rn) is the primary solution for on-device Whisper in React Native.

### Key Features
- React Native binding for whisper.cpp
- Built-in Voice Activity Detection (VAD) using Silero VAD model
- Real-time transcription support
- iOS uses pre-built xcframework (or build from source)
- Supports medium/large models with Extended Virtual Addressing on iOS

### Platform Notes
- **iOS**: Works seamlessly with Core ML acceleration on Apple Neural Engine (3x+ faster than CPU)
- **Android**: Experiences delays; workaround involves recording with expo-av, converting to 16kHz bitrate using ffmpeg-kit-react-native

### Performance Expectations
| Device Tier | Model Size | Speed |
|-------------|------------|-------|
| Flagship phones | tiny/base | Near real-time to 1.5x |
| Budget phones | tiny (quantized) | 2-4x real-time |
| Apple Silicon (ANE) | small/medium | Real-time possible |

## Alternative: React Native ExecuTorch

[React Native ExecuTorch](https://docs.swmansion.com/react-native-executorch/docs/0.4.x/natural-language-processing/useSpeechToText) offers a `useSpeechToText` hook.

### Features
- Supports models: "moonshine", "whisper", "whisperMultilingual"
- v0.4.0 introduced multilingual Whisper
- Uses algorithm adapted for mobile from whisper-streaming
- Overlapping audio chunks for arbitrary length audio

## Model Selection

### Whisper Large V3 Turbo
- 6x faster inference than Large V3
- Reduced decoder layers (32 → 4)
- 809M parameters
- Accuracy within 1-2% of full model

### Quantization
- INT4/INT8 quantization reduces latency by up to 20%
- Makes edge inference practical for streaming

## Native Platform APIs

[@react-native-voice/voice](https://github.com/react-native-voice/voice) uses native OS speech recognition:
- Requires Google Speech Recognizing Engine on Android
- Less control but simpler integration
- May require network for some features

## Latency Considerations

From [WhisperFlow research](https://arxiv.org/pdf/2412.11272):
- MacBook Air (entry-level): ~1 second per-word latency
- M2 chip with Whisper small: ~7W power consumption
- 2x lower latency than standard Whisper

## Sources
- [whisper.rn GitHub](https://github.com/mybigday/whisper.rn)
- [React Native ExecuTorch Docs](https://docs.swmansion.com/react-native-executorch/docs/0.4.x/natural-language-processing/useSpeechToText)
- [LogRocket: Using Whisper in React Native](https://blog.logrocket.com/using-whisper-speech-recognition-react-native/)
- [whisper.cpp GitHub](https://github.com/ggml-org/whisper.cpp)
- [WhisperKit Paper](https://arxiv.org/html/2507.10860v1)
