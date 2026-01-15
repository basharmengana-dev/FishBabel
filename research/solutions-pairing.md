# Device Pairing Solutions

## Do We Need Device Communication?

**Key insight**: If each device processes audio locally (STT → Translation → TTS), the devices may not need real-time communication at all.

### What Needs to Be Shared
1. **Initial setup**: Language pair configuration (e.g., "I speak English, you speak Spanish")
2. **Session state**: Start/end conversation, connection status
3. **Optional**: Transcript sync for later review

### Minimal Pairing
For MVP, pairing could be as simple as:
- Each user manually selects their language
- No device-to-device communication needed
- Each phone processes independently

## WiFi Direct Solutions

### react-native-wifi-p2p

[react-native-wifi-p2p](https://github.com/kirillzyusko/react-native-wifi-p2p) - WiFi Direct P2P for React Native.

#### Features
- Discover and connect to nearby devices
- No internet required
- High bandwidth for data transfer

#### Limitations
- **Android only** - iOS would need react-native-multipeer
- Does not work on emulators - requires real devices
- Android 13+ requires NEARBY_WIFI_DEVICES permission

#### API
```javascript
// Start discovering peers
await startDiscoveringPeers();

// Subscribe to peer updates
subscribeOnPeersUpdates((peers) => {
  console.log('Available peers:', peers);
});
```

### rn-wifi-p2p

[rn-wifi-p2p](https://github.com/matheus-caldeira/rn-wifi-p2p) - Alternative WiFi Direct library.
- Ideal for offline messaging and file sharing
- Android 13+ permission handling built-in

## Bluetooth Low Energy (BLE) Solutions

### react-native-ble-plx

[react-native-ble-plx](https://www.npmjs.com/package/react-native-ble-plx) - Full-featured BLE library.

#### Features
- Scan for BLE devices
- Connect to peripherals
- Discover services/characteristics
- Read/write data
- Background mode on iOS

#### Limitations
- Does NOT support Bluetooth Classic
- Cannot create bonds with peripherals
- No peripheral (server) mode

### react-native-ble-manager

Similar to ble-plx with additional features:
- Bonding peripherals
- Request connection priority
- Get connected/bonded peripherals

### react-native-discovery

[react-native-discovery](https://github.com/yonahforst/react-native-discovery) - Simple BLE discovery.
- Exchange small values (ID, username)
- Works in foreground and background
- Good for basic pairing

## Multi-Medium Solution

### react-native-google-nearby-messages

[react-native-google-nearby-messages](https://github.com/mrousavy/react-native-google-nearby-messages) - Google's Nearby API wrapper.

#### Features
- **Multiple mediums**: Bluetooth, BLE, WiFi, near-ultrasonic audio
- Broadcast and receive small payloads
- Cross-platform (iOS & Android)
- Custom discovery modes (broadcast, scan)
- React hooks support

#### Use Case
- Best for simple device discovery and small data exchange
- Doesn't require manual pairing steps from user
- "Just works" proximity detection

## Cross-Platform Considerations

| Solution | iOS | Android | No Internet | Data Size |
|----------|-----|---------|-------------|-----------|
| WiFi Direct | No* | Yes | Yes | Large |
| BLE | Yes | Yes | Yes | Small (~512 bytes) |
| Google Nearby | Yes | Yes | Yes | Small |
| QR Code | Yes | Yes | N/A | Small |

*iOS requires react-native-multipeer for similar functionality

## Recommendation

### For This App

**Option A: Minimal Pairing (Recommended for MVP)**
- No device communication needed
- Users manually configure their language
- Each device processes independently
- Simple, reliable, no connectivity issues

**Option B: Google Nearby Messages**
- If you want automatic device discovery
- Exchange language configuration
- Works on both platforms
- Small learning curve

**Option C: QR Code + Manual**
- One device generates QR with session config
- Other device scans to join
- No real-time connection needed
- Works offline, cross-platform

### Implementation Priority

1. **MVP**: Manual configuration, no pairing
2. **v1.1**: QR code session sharing
3. **v2.0**: Google Nearby for seamless discovery

## Android Permissions Note

From Android API 23+, Bluetooth and WiFi scans require location permission.
Use [react-native-android-location-enabler](https://www.npmjs.com/package/react-native-android-location-enabler) to handle this.

## Sources
- [react-native-wifi-p2p GitHub](https://github.com/kirillzyusko/react-native-wifi-p2p)
- [react-native-ble-plx npm](https://www.npmjs.com/package/react-native-ble-plx)
- [react-native-google-nearby-messages GitHub](https://github.com/mrousavy/react-native-google-nearby-messages)
- [BLE Integration Guide](https://stormotion.io/blog/what-to-consider-when-integrating-ble-in-your-react-native-app/)
- [OneClick BLE PLX Guide](https://www.oneclickitsolution.com/blog/ble-plx-in-react-native)
