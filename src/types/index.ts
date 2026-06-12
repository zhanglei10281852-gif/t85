export type HeritageLevel = '国家级' | '省级'
export type HeritageCategory = '传统美术' | '传统戏剧' | '传统技艺'

export interface CraftStep {
  stepNumber: number
  title: string
  description: string
}

export interface Inheritor {
  name: string
  intro: string
  yearsOfExperience: number
  story: string
  avatar: string
}

export interface QuizQuestion {
  id: number
  question: string
  options: [string, string, string, string]
  correctIndex: number
  explanation: string
}

export interface HeritageItem {
  id: string
  name: string
  level: HeritageLevel
  category: HeritageCategory
  intro: string
  history: string
  images: string[]
  craftSteps: CraftStep[]
  inheritor: Inheritor
  quiz: QuizQuestion[]
}

export interface BannerItem {
  id: string
  title: string
  subtitle: string
  image: string
  heritageId?: string
}

export interface UserState {
  viewedIds: string[]
  scores: Record<string, number>
  favoriteIds: string[]
  totalMinutes: number
}

export type ThemeMode = 'light' | 'dark'
