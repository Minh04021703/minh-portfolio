export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  cover: string;
  audio: string;
}

export type MusicData = MusicTrack[];
