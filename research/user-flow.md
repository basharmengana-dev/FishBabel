# User Flow

## 1. Pairing Phase

Two users connect their apps before starting the conversation.

Potential pairing methods:
- Bluetooth discovery
- QR code scan
- Local network (WiFi)
- Unique session code

## 2. Conversation Loop

```
User A speaks in Language A
        │
        ▼
User B's phone captures audio via microphone
        │
        ▼
On-device transcription (speech-to-text)
        │
        ▼
Local LLM translates text to Language B
        │
        ▼
Text-to-speech plays translation in User B's headphones
        │
        ▼
User B responds in Language B
        │
        ▼
(Reverse process on User A's device)
```

## 3. Session End

- Users disconnect/unpair
- Optional: Save conversation transcript
