/**
 * useAudioRecorder Hook
 * Manages audio recording state for push-to-talk
 */
import {useState, useCallback} from 'react';
import {audioService} from '../services/audio';

interface UseAudioRecorderResult {
  isRecording: boolean;
  recordingPath: string | null;
  error: string | null;
  startRecording: () => Promise<void>;
  stopRecording: () => Promise<string | null>;
  cancelRecording: () => Promise<void>;
}

export function useAudioRecorder(): UseAudioRecorderResult {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingPath, setRecordingPath] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startRecording = useCallback(async () => {
    try {
      setError(null);
      setRecordingPath(null);
      await audioService.startRecording();
      setIsRecording(true);
    } catch (err: any) {
      setError(err.message);
      setIsRecording(false);
    }
  }, []);

  const stopRecording = useCallback(async (): Promise<string | null> => {
    try {
      const path = await audioService.stopRecording();
      setIsRecording(false);
      setRecordingPath(path);
      return path;
    } catch (err: any) {
      setError(err.message);
      setIsRecording(false);
      return null;
    }
  }, []);

  const cancelRecording = useCallback(async () => {
    await audioService.cancelRecording();
    setIsRecording(false);
    setRecordingPath(null);
  }, []);

  return {
    isRecording,
    recordingPath,
    error,
    startRecording,
    stopRecording,
    cancelRecording,
  };
}
