
export interface IAbout {
  _id: string;
  bio: string;
  skills: string[];
  socials?: {
    facebook?: string;
    github?: string;
    linkedin?: string;
  };
}

