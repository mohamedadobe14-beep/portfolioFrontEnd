export interface IProject {
  _id?: string;
  title: string;
  description: string;
  tech: string[];
  imageURL: string;
  githubLink?: string;
}
