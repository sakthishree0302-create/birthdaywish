export interface TimelineItem {
  id: string;
  icon: string;
  title: string;
  stage: string;
  description: string;
  color: string;
}

export interface ReasonItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  tag: string;
  gradient: string;
}

export interface StarMessage {
  id: number;
  message: string;
  title: string;
  icon: string;
}

export interface WishRainItem {
  id: string;
  text: string;
  left: number;
  duration: number;
  delay: number;
  fontSize: string;
  opacity: number;
  color: string;
}
