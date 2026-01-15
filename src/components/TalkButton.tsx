/**
 * TalkButton Component
 * Push-to-talk button - hold to record, release to stop
 */
import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  View,
  Vibration,
} from 'react-native';

interface TalkButtonProps {
  isRecording: boolean;
  disabled?: boolean;
  onPressIn: () => void;
  onPressOut: () => void;
}

export function TalkButton({
  isRecording,
  disabled = false,
  onPressIn,
  onPressOut,
}: TalkButtonProps) {
  const handlePressIn = () => {
    if (disabled) return;
    Vibration.vibrate(50); // Haptic feedback
    onPressIn();
  };

  const handlePressOut = () => {
    if (disabled) return;
    Vibration.vibrate(50); // Haptic feedback
    onPressOut();
  };

  return (
    <Pressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={({pressed}) => [
        styles.button,
        isRecording && styles.buttonRecording,
        pressed && !disabled && styles.buttonPressed,
        disabled && styles.buttonDisabled,
      ]}>
      <View style={styles.content}>
        <View style={[styles.indicator, isRecording && styles.indicatorActive]} />
        <Text style={[styles.text, disabled && styles.textDisabled]}>
          {isRecording ? 'RECORDING...' : 'HOLD TO TALK'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonRecording: {
    backgroundColor: '#EF4444',
  },
  buttonPressed: {
    transform: [{scale: 0.95}],
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  content: {
    alignItems: 'center',
  },
  indicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginBottom: 12,
  },
  indicatorActive: {
    backgroundColor: '#FFFFFF',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  textDisabled: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
});
