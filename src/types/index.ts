export interface TypeDefinitions {
  // Add any global type definitions here
}

export type SocialPlatform = 
  | "linkedin" 
  | "github" 
  | "twitter" 
  | "instagram" 
  | "whatsapp" 
  | "email";

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
