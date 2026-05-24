export type Category = 'All' | 'Web' | 'Mobile' | 'Design' | 'Backend' | 'Desktop'

export interface Project {
  id: string
  title: string
  description: string
  category: Exclude<Category, 'All'>
  initial: string
  url?: string
  link?: string
  year?: string
  tags?: string[]
  tech?: string[]
  stack?: string[]
  body?: string
  features?: string[]
}
