
export type MediaType = "Audio" | "Video" | "Image";

export type FilterType = "All" | MediaType;

export interface MediaFile {
  id: string;
  name: string;
  type: MediaType;
  size: string;
  date: string;
  image: string;
  url?: string;
  fileName?: string;
}

export interface UploadFilter {
  name: FilterType;
  icon: string;
}
