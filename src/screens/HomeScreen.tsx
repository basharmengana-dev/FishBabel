/**
 * HomeScreen
 * Main screen with push-to-talk functionality
 */
import React from 'react';
import {View, Text, StyleSheet, SafeAreaView} from 'react-native';
import {TalkButton} from '../components/TalkButton';
import {useAudioRecorder} from '../hooks/useAudioRecorder';

export function HomeScreen() {
  const {isRecording, recordingPath, error, startRecording, stopRecording} =
    useAudioRecorder();

  const handlePressIn = () => {
    startRecording();
  };

  const handlePressOut = async () => {
    const path = await stopRecording();
    if (path) {
      console.log('Recording saved to:', path);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>FishBabel</Text>
        <Text style={styles.subtitle}>Real-time Translation</Text>
      </View>

      <View style={styles.statusContainer}>
        <Text style={styles.statusLabel}>Status</Text>
        <Text style={styles.statusText}>
          {isRecording ? 'Recording...' : 'Ready'}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TalkButton
          isRecording={isRecording}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        />
      </View>

      <View style={styles.infoContainer}>
        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {recordingPath && (
          <View style={styles.pathBox}>
            <Text style={styles.pathLabel}>Last Recording:</Text>
            <Text style={styles.pathText} numberOfLines={2}>
              {recordingPath}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Hold the button to record, release to stop
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingTop: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1E293B',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 4,
  },
  statusContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 14,
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  statusText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#334155',
    marginTop: 4,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    paddingHorizontal: 20,
    minHeight: 100,
  },
  errorBox: {
    backgroundColor: '#FEE2E2',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
  },
  pathBox: {
    backgroundColor: '#E0F2FE',
    padding: 12,
    borderRadius: 8,
  },
  pathLabel: {
    fontSize: 12,
    color: '#0369A1',
    fontWeight: '600',
    marginBottom: 4,
  },
  pathText: {
    fontSize: 12,
    color: '#0C4A6E',
    fontFamily: 'monospace',
  },
  footer: {
    paddingBottom: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#94A3B8',
  },
});
