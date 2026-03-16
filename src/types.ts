export interface ThumbnailIdea {
  textOptions: string[];
  visualConcept: string;
  colorPalette: {
    primary: string;
    secondary: string;
    accent: string;
    description: string;
  };
  proTip: string;
}

export interface ExampleThumbnail {
  title: string;
  niche: string;
  imageUrl: string;
}
