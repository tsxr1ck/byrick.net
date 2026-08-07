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
  title: "React & Full-Stack Engineer",
  organization: "Sonoro Digital",
  location: "Guaymas, Sonora, Mexico",
  bio: "Detail-oriented Full-Stack Developer specializing in multi-tenant web platforms, intuitive UIs, and automated workflows. Bridging frontend usability with robust backend architectures using React, Next.js, TypeScript, Node.js, and Supabase.",
  stack: ["React", "TypeScript", "Next.js", "Node.js", "Supabase", "TailwindCSS", "Bun", "SwiftUI"]
}
