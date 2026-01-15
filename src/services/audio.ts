/**
 * Audio Recording Service
 * Simplified from whisper project - recording only, no playback
 */
import AudioRecorderPlayer, {
  AudioEncoderAndroidType,
  AudioSourceAndroidType,
  AVEncoderAudioQualityIOSType,
  AVEncodingOption,
} from 'react-native-audio-recorder-player';
import {Platform, PermissionsAndroid} from 'react-native';
import RNFS from 'react-native-fs';
import {AudioError} from '../types';

class AudioService {
  private audioRecorderPlayer: AudioRecorderPlayer;
  private currentRecordingPath: string | null = null;
  private isRecording = false;

  constructor() {
    this.audioRecorderPlayer = new AudioRecorderPlayer();
  }

  /**
   * Request microphone permission (Android only)
   */
  private async requestMicrophonePermission(): Promise<boolean> {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Microphone Permission',
            message: 'FishBabel needs access to your microphone to record speech for translation',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn('Permission error:', err);
        return false;
      }
    }
    // iOS permissions are handled via Info.plist
    return true;
  }

  /**
   * Start recording audio
   */
  async startRecording(): Promise<void> {
    if (this.isRecording) {
      throw new AudioError('Recording already in progress');
    }

    try {
      // Request permission
      const hasPermission = await this.requestMicrophonePermission();
      if (!hasPermission) {
        throw new AudioError('Microphone permission denied');
      }

      // Generate file path
      const timestamp = Date.now();
      const fileName = `recording_${timestamp}.m4a`;
      const absolutePath = `${RNFS.CachesDirectoryPath}/${fileName}`;
      const recorderPath =
        Platform.OS === 'ios' ? `file://${absolutePath}` : absolutePath;
      this.currentRecordingPath = absolutePath;

      // Audio configuration optimized for speech (22kHz mono, 48kbps AAC)
      const audioSet = {
        AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
        AudioSourceAndroid: AudioSourceAndroidType.MIC,
        AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.low,
        AVNumberOfChannelsKeyIOS: 1, // Mono for speech
        AVFormatIDKeyIOS: AVEncodingOption.aac,
        AVSampleRateKeyIOS: 22050, // 22kHz (Whisper resamples to 16kHz)
        AVEncoderBitRateKeyIOS: 48000, // 48kbps
      };

      // Start recording
      await this.audioRecorderPlayer.startRecorder(recorderPath, audioSet);
      this.isRecording = true;

      console.log('Recording started:', this.currentRecordingPath);
    } catch (error: any) {
      this.isRecording = false;
      this.currentRecordingPath = null;

      if (error instanceof AudioError) {
        throw error;
      }

      console.error('Recording start error:', error);
      throw new AudioError(`Failed to start recording: ${error.message}`);
    }
  }

  /**
   * Stop recording and return file path
   */
  async stopRecording(): Promise<string> {
    if (!this.isRecording || !this.currentRecordingPath) {
      throw new AudioError('No recording in progress');
    }

    try {
      await this.audioRecorderPlayer.stopRecorder();
      this.isRecording = false;

      const recordingPath = this.currentRecordingPath;
      this.currentRecordingPath = null;

      // Verify file exists
      const fileExists = await RNFS.exists(recordingPath);
      if (!fileExists) {
        throw new AudioError('Recording file not found');
      }

      // Check file size (minimum 1KB)
      const fileInfo = await RNFS.stat(recordingPath);
      if (fileInfo.size < 1000) {
        throw new AudioError('Recording is too short or empty');
      }

      console.log('Recording stopped:', recordingPath, `(${fileInfo.size} bytes)`);
      return recordingPath;
    } catch (error: any) {
      this.isRecording = false;
      this.currentRecordingPath = null;

      if (error instanceof AudioError) {
        throw error;
      }

      console.error('Recording stop error:', error);
      throw new AudioError(`Failed to stop recording: ${error.message}`);
    }
  }

  /**
   * Cancel recording without saving
   */
  async cancelRecording(): Promise<void> {
    if (!this.isRecording) {
      return;
    }

    try {
      await this.audioRecorderPlayer.stopRecorder();
    } catch (error) {
      console.warn('Error stopping recorder during cancel:', error);
    }

    this.isRecording = false;

    // Delete the recording file if it exists
    if (this.currentRecordingPath) {
      try {
        const fileExists = await RNFS.exists(this.currentRecordingPath);
        if (fileExists) {
          await RNFS.unlink(this.currentRecordingPath);
        }
      } catch (error) {
        console.warn('Error deleting cancelled recording:', error);
      }
      this.currentRecordingPath = null;
    }
  }

  /**
   * Check if currently recording
   */
  getIsRecording(): boolean {
    return this.isRecording;
  }
}

export const audioService = new AudioService();
