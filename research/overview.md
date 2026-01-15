# Real-Time Translation App

## Core Concept

A peer-to-peer interpreter app where two people speaking different languages can have a natural conversation, each hearing the other in their own language through headphones.

## Key Characteristics

- **Local processing**: Transcription and translation happen on-device (no cloud dependency, better privacy, works offline)
- **Symmetric**: Both users run the same app, just configured for different languages
- **Real-time**: Minimal latency for natural conversation flow
- **Hardware**: Each user needs phone + headphones/earbuds

## Technology Stack

- React Native (cross-platform mobile)
- On-device speech-to-text
- Local LLM for translation
- Text-to-speech engine
