export interface Profile {
  name: string
  title: string
  organization: string
  location: string
  bio: string
  stack: string[]
}

export const PROFILE: Profile = {
  name: "Ricardo",
  title: "Software Engineer",
  organization: "Sonoro Digital",
  location: "Guaymas, Sonora, Mexico",
  bio: "Full-stack developer focused on architecting scalable applications and intelligent autonomous systems. Passionate about pixel-perfect UI and seamless user experiences.",
  stack: ["React", "TypeScript", "Next.js", "Node.js", "Bun", "Supabase", "TailwindCSS", "SwiftUI"]
}
