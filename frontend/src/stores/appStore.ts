import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useLocalStorage } from '../composables/useLocalStorage'

// Types
export interface Guide {
  id: number
  title: string
  author: string
  avatar: string
  image: string
  description: string
  destination: string
  likes: number
  comments: number
  hasCompanionInvite: boolean
  createdAt: string
  isLiked?: boolean
  isFavorited?: boolean
  routePlanning?: string
  accommodation?: string
  tips?: string
  commentList?: Comment[]
}

export interface Comment {
  id: number
  author: string
  content: string
  createdAt: string
}

export interface TravelPlan {
  id: number
  destination: string
  startDate: string
  endDate: string
  days: number
  hasReminder: boolean
  status: 'upcoming' | 'planning'
  createdAt: string
}

export interface Checkin {
  id: number
  destination: string
  image: string
  date: string
  rating: number
  comment: string
}

export interface Favorite {
  id: number
  guideId: number
  title: string
  author: string
  image: string
  destination: string
  collectedAt: string
}

// Default data
const defaultGuides: Guide[] = [
  {
    id: 1,
    title: '沙溪古镇三天两夜深度游',
    author: '旅行达人小王',
    avatar: '👨‍🦱',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shaxi%20ancient%20town%20market%20square%20traditional%20architecture%20peaceful%20morning&image_size=square_hd',
    description: '如何避开人群，在沙溪古镇体验真正的慢生活。',
    destination: '云南沙溪古镇',
    likes: 234,
    comments: 56,
    hasCompanionInvite: true,
    createdAt: '3天前',
    commentList: []
  },
  {
    id: 2,
    title: '衢山岛最全拍照攻略',
    author: '摄影师阿杰',
    avatar: '📸',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=qushan%20island%20wind%20turbines%20sunset%20sea%20dramatic%20sky&image_size=square_hd',
    description: '分享衢山岛最佳拍摄地点和时间，拍出刷爆朋友圈的照片。',
    destination: '浙江衢山岛',
    likes: 189,
    comments: 42,
    hasCompanionInvite: false,
    createdAt: '5天前',
    commentList: []
  },
  {
    id: 3,
    title: '雨崩村徒步避坑指南',
    author: '户外探险家',
    avatar: '🎒',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=yubeng%20village%20trekking%20snow%20mountain%20path%20autumn%20colors&image_size=square_hd',
    description: '徒步雨崩必须知道的10件事，让你的旅途更顺利。',
    destination: '云南雨崩村',
    likes: 312,
    comments: 78,
    hasCompanionInvite: true,
    createdAt: '1周前',
    commentList: []
  }
]

const defaultPlans: TravelPlan[] = [
  {
    id: 1,
    destination: '云南雨崩村',
    startDate: '2026-05-10',
    endDate: '2026-05-14',
    days: 5,
    hasReminder: true,
    status: 'upcoming',
    createdAt: '2026-04-20'
  }
]

const defaultCheckins: Checkin[] = [
  {
    id: 1,
    destination: '沙溪古镇',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shaxi%20ancient%20town%20market%20square%20traditional%20architecture%20peaceful%20morning&image_size=square_hd',
    date: '2026-04-15',
    rating: 5,
    comment: '非常宁静的古镇，适合放慢脚步体验生活。'
  }
]

export const useAppStore = defineStore('app', () => {
  // Guides - 持久化
  const guides = useLocalStorage<Guide[]>('niche-tourism-guides', [...defaultGuides])

  // User guides - 持久化
  const userGuides = useLocalStorage<Guide[]>('niche-tourism-user-guides', [])

  // Travel plans - 持久化
  const travelPlans = useLocalStorage<TravelPlan[]>('niche-tourism-plans', [...defaultPlans])

  // Checkins - 持久化
  const checkins = useLocalStorage<Checkin[]>('niche-tourism-checkins', [...defaultCheckins])

  // Favorites - 持久化
  const favorites = useLocalStorage<Favorite[]>('niche-tourism-favorites', [])

  // Liked guides - 持久化
  const likedGuideIds = useLocalStorage<number[]>('niche-tourism-liked-ids', [])

  // Computed: get all guides (default + user guides)
  const allGuides = computed(() => {
    return [
      ...guides.value.map(g => ({
        ...g,
        isLiked: likedGuideIds.value.includes(g.id),
        isFavorited: favorites.value.some(f => f.guideId === g.id)
      })),
      ...userGuides.value.map(g => ({
        ...g,
        isLiked: likedGuideIds.value.includes(g.id),
        isFavorited: favorites.value.some(f => f.guideId === g.id)
      }))
    ]
  })

  // Actions
  function addGuide(guide: Omit<Guide, 'id' | 'createdAt' | 'author' | 'avatar' | 'likes' | 'comments'>) {
    const newGuide: Guide = {
      ...guide,
      id: Date.now(),
      author: '我',
      avatar: '👤',
      createdAt: '刚刚',
      likes: 0,
      comments: 0,
      commentList: []
    }
    userGuides.value.unshift(newGuide)
    return newGuide
  }

  function getGuideById(id: number): Guide | undefined {
    return allGuides.value.find(g => g.id === id)
  }

  function toggleLike(guideId: number): boolean {
    const index = likedGuideIds.value.indexOf(guideId)
    const guide = getGuideById(guideId)
    
    if (index > -1) {
      likedGuideIds.value.splice(index, 1)
      if (guide) guide.likes = Math.max(0, guide.likes - 1)
      return false
    } else {
      likedGuideIds.value.push(guideId)
      if (guide) guide.likes = guide.likes + 1
      return true
    }
  }

  function toggleFavorite(guide: Guide): boolean {
    const favIndex = favorites.value.findIndex(f => f.guideId === guide.id)
    
    if (favIndex > -1) {
      favorites.value.splice(favIndex, 1)
      return false
    } else {
      favorites.value.unshift({
        id: Date.now(),
        guideId: guide.id,
        title: guide.title,
        author: guide.author,
        image: guide.image,
        destination: guide.destination,
        collectedAt: '刚刚'
      })
      return true
    }
  }

  function addComment(guideId: number, content: string): Comment {
    const guide = getGuideById(guideId)
    const newComment: Comment = {
      id: Date.now(),
      author: '我',
      content,
      createdAt: '刚刚'
    }
    
    if (guide) {
      if (!guide.commentList) {
        guide.commentList = []
      }
      guide.commentList.unshift(newComment)
      guide.comments = guide.comments + 1
    }
    
    return newComment
  }

  function addPlan(plan: Omit<TravelPlan, 'id' | 'days' | 'status' | 'createdAt'>) {
    const start = new Date(plan.startDate)
    const end = new Date(plan.endDate)
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
    
    const newPlan: TravelPlan = {
      ...plan,
      id: Date.now(),
      days,
      status: 'planning',
      createdAt: new Date().toISOString().split('T')[0] || ''
    }
    travelPlans.value.unshift(newPlan)
    return newPlan
  }

  function togglePlanReminder(planId: number): boolean {
    const plan = travelPlans.value.find(p => p.id === planId)
    if (plan) {
      plan.hasReminder = !plan.hasReminder
      return plan.hasReminder
    }
    return false
  }

  function deletePlan(planId: number) {
    const index = travelPlans.value.findIndex(p => p.id === planId)
    if (index > -1) {
      travelPlans.value.splice(index, 1)
    }
  }

  function shareCompanionInvite(guide: Guide): string {
    const shareText = `【同行邀约】我正在寻找同好一起去 ${guide.destination}！\n攻略：${guide.title}\n快来加入我的旅行吧！`
    return shareText
  }

  return {
    // State
    guides,
    userGuides,
    travelPlans,
    checkins,
    favorites,
    likedGuideIds,
    
    // Computed
    allGuides,
    
    // Actions
    addGuide,
    getGuideById,
    toggleLike,
    toggleFavorite,
    addComment,
    addPlan,
    togglePlanReminder,
    deletePlan,
    shareCompanionInvite
  }
})
