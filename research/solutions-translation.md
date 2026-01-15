# Translation Solutions

## Option 1: llama.rn (General LLM)

[llama.rn](https://github.com/mybigday/llama.rn) is the React Native binding for llama.cpp.

### Key Features
- Runs GGUF-formatted models directly on device
- v0.10+ requires React Native New Architecture
- GPU support on Qualcomm Adreno 700+ devices via OpenCL
- Supports text-only (Gemma) and multimodal models (SmolVLM2)

### Apps Using llama.rn
- **ChatterUI**: Simple frontend for LLMs in React Native
- **PocketPal AI**: Language models directly on phone

### Performance Notes
- llama.cpp optimized for CPU inference
- MLC-LLM leverages GPU but doesn't show clear advantage in practice
- Each generation of Snapdragon SoCs shows ~50% prefill speed improvement

## Option 2: Specialized Translation Models

### NLLB-200 (Meta)
- Supports 200+ languages including low-resource languages
- 44% better than previous state-of-the-art
- **Model sizes**: 600M, 1.3B (distilled), 1.3B, 3.3B parameters
- **Critical limitation**: CC-BY-NC 4.0 license prohibits commercial use
- Smallest variant (600M distilled) is 2.5GB - still large for mobile

### M2M-100 (Meta)
- True many-to-many translation for 100 languages
- No English-centric dependency
- **Model sizes**: 400M, 1.2B, 12B parameters
- More permissive licensing than NLLB

### CTranslate2 for Optimization
[CTranslate2](https://github.com/OpenNMT/CTranslate2) - Fast inference engine for Transformer models
- Supports M2M-100, NLLB, BART, mBART, T5, Whisper
- Quantization: FP16, INT16, INT8
- NLLB-200 is 3x faster than M2M-100 on RTX A6000

## Option 3: Platform-Specific SDKs

### Apple Core ML
[On-Device Llama with Core ML](https://machinelearning.apple.com/research/core-ml-on-device-llama)
- ~33 tokens/s decoding for Llama-3.1-8B-Instruct on M1 Max
- INT4 quantization with stateful KV cache

### Llama Stack
- Official Swift & Kotlin SDKs
- Supports local (on-device) and remote inference

## Recommendation

For this app, consider:

1. **For commercial use**: M2M-100-418M with CTranslate2 optimization
   - Permissive license
   - Smaller model size
   - Good language coverage (100 languages)

2. **For best quality (non-commercial)**: NLLB-200-distilled-600M
   - Superior translation quality
   - 200+ language support
   - Research/personal use only

3. **For flexibility**: Small LLM (Gemma 2B, Phi-3-mini) via llama.rn
   - Can do translation + other tasks
   - More future-proof
   - Larger size but more versatile

## Latency Budget

Target: <500ms for translation step

With quantization and streaming:
- Prefill: 100-200ms
- Generation: 200-300ms (for short sentences)

## Sources
- [llama.rn GitHub](https://github.com/mybigday/llama.rn)
- [Hugging Face: LLM Inference on Edge](https://huggingface.co/blog/llm-inference-on-edge)
- [Callstack: MLC-LLM Guide](https://www.callstack.com/blog/want-to-run-llms-on-your-device-meet-mlc)
- [Picovoice: Open Source Translation Models](https://picovoice.ai/blog/open-source-translation/)
- [Mobile LLM Benchmarks Paper](https://arxiv.org/html/2410.03613v1)
- [Apple Core ML Research](https://machinelearning.apple.com/research/core-ml-on-device-llama)
