export interface VideoBlockProps {
  videoUrl: string;
  title: string;
  description: string;
  thumbnail: string;
  showTitle?: boolean;
}

export interface VideoSectionProps {
  title: string;
  introText: string;
  videos: VideoBlockProps[];
}