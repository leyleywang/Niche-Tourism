<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAppStore, type Guide } from '../stores/appStore'

const store = useAppStore()

const activeTab = ref('checkins')

const showCreatePlanModal = ref(false)
const newPlan = ref({
  destination: '',
  startDate: '',
  endDate: '',
  hasReminder: true
})

const selectedDetailType = ref<'favorite' | 'guide' | 'checkin' | null>(null)
const selectedDetailId = ref<number | null>(null)
const selectedGuideService = ref<number | null>(null)

const selectedFavorite = computed(() => {
  if (selectedDetailType.value === 'favorite' && selectedDetailId.value !== null) {
    const fav = store.favorites.find(f => f.id === selectedDetailId.value)
    if (fav) {
      return store.getGuideById(fav.guideId)
    }
  }
  return undefined
})

const selectedMyGuide = computed(() => {
  if (selectedDetailType.value === 'guide' && selectedDetailId.value !== null) {
    return store.userGuides.find(g => g.id === selectedDetailId.value)
  }
  return undefined
})

const selectedCheckin = computed(() => {
  if (selectedDetailType.value === 'checkin' && selectedDetailId.value !== null) {
    return store.checkins.find(c => c.id === selectedDetailId.value)
  }
  return undefined
})

const currentGuide = computed<Guide | undefined>(() => {
  if (selectedDetailType.value === 'favorite') {
    return selectedFavorite.value
  } else if (selectedDetailType.value === 'guide') {
    return selectedMyGuide.value
  }
  return undefined
})

const guidesList = [
  {
    id: 1,
    name: '李向导',
    avatar: '👨‍🌾',
    specialty: '沙溪古镇、大理周边',
    rating: 4.9,
    reviews: 156,
    price: '¥300/天',
    description: '土生土长的沙溪人，熟悉每一条古道和村落，能带你体验最地道的白族文化。'
  },
  {
    id: 2,
    name: '张向导',
    avatar: '🧗',
    specialty: '雨崩徒步、香格里拉',
    rating: 4.8,
    reviews: 89,
    price: '¥500/天',
    description: '资深户外向导，有10年徒步经验，熟悉雨崩的每条路线，能提供专业的安全指导。'
  },
  {
    id: 3,
    name: '王向导',
    avatar: '🏝️',
    specialty: '舟山群岛、海岛游',
    rating: 4.7,
    reviews: 123,
    price: '¥400/天',
    description: '舟山本地人，熟悉各大海岛的最佳游玩时间和隐藏景点，能带你吃到最新鲜的海鲜。'
  }
]

const toggleModal = () => {
  showCreatePlanModal.value = !showCreatePlanModal.value
}

const submitPlan = () => {
  if (newPlan.value.destination && newPlan.value.startDate && newPlan.value.endDate) {
    store.addPlan({
      destination: newPlan.value.destination,
      startDate: newPlan.value.startDate,
      endDate: newPlan.value.endDate,
      hasReminder: newPlan.value.hasReminder
    })
    
    toggleModal()
    newPlan.value = {
      destination: '',
      startDate: '',
      endDate: '',
      hasReminder: true
    }
  }
}

const toggleReminder = (planId: number) => {
  store.togglePlanReminder(planId)
}

const deletePlan = (planId: number) => {
  store.deletePlan(planId)
}

const showFavoriteDetail = (id: number) => {
  selectedDetailType.value = 'favorite'
  selectedDetailId.value = id
}

const showGuideDetail = (id: number) => {
  selectedDetailType.value = 'guide'
  selectedDetailId.value = id
}

const showCheckinDetail = (id: number) => {
  selectedDetailType.value = 'checkin'
  selectedDetailId.value = id
}

const closeDetail = () => {
  selectedDetailType.value = null
  selectedDetailId.value = null
}

const showGuideServiceDetail = (id: number) => {
  selectedGuideService.value = id
}

const closeGuideServiceDetail = () => {
  selectedGuideService.value = null
}

const getCurrentGuide = (): Guide | undefined => {
  if (selectedDetailType.value === 'favorite') {
    return selectedFavorite.value
  } else if (selectedDetailType.value === 'guide') {
    return selectedMyGuide.value
  }
  return undefined
}

const handleLike = (e: Event) => {
  e.stopPropagation()
  const guide = getCurrentGuide()
  if (guide) {
    store.toggleLike(guide.id)
  }
}

const handleFavorite = (e: Event) => {
  e.stopPropagation()
  const guide = getCurrentGuide()
  if (guide) {
    store.toggleFavorite(guide)
  }
}

const focusDateInput = (elementId: string) => {
  const input = document.getElementById(elementId) as HTMLInputElement
  if (input) {
    input.showPicker?.()
  }
}
</script>

<template>
  <div class="my-view">
    <div class="profile-section">
      <div class="profile-info">
        <div class="avatar"><span class="icon icon-user"></span></div>
        <div class="profile-details">
          <h2 class="username">旅行爱好者</h2>
          <p class="profile-stats">
            打卡 <span class="highlight">{{ store.checkins.length }}</span> 地 | 
            收藏 <span class="highlight">{{ store.favorites.length }}</span> 篇 |
            发布 <span class="highlight">{{ store.userGuides.length }}</span> 篇攻略
          </p>
        </div>
      </div>
      <button class="edit-btn">编辑资料</button>
    </div>

    <div class="tabs-section">
      <div class="tabs">
        <button
          class="tab-btn"
          :class="{ active: activeTab === 'checkins' }"
          @click="activeTab = 'checkins'"
        >
          打卡记录
        </button>
        <button
          class="tab-btn"
          :class="{ active: activeTab === 'favorites' }"
          @click="activeTab = 'favorites'"
        >
          攻略收藏
        </button>
        <button
          class="tab-btn"
          :class="{ active: activeTab === 'plans' }"
          @click="activeTab = 'plans'"
        >
          旅行计划
        </button>
        <button
          class="tab-btn"
          :class="{ active: activeTab === 'guides' }"
          @click="activeTab = 'guides'"
        >
          我的攻略
        </button>
      </div>
    </div>

    <div v-if="activeTab === 'checkins'" class="content-section">
      <div class="checkins-list">
        <div
          v-for="checkin in store.checkins"
          :key="checkin.id"
          class="checkin-card card-clickable"
          @click="showCheckinDetail(checkin.id)"
        >
          <img class="checkin-image" :src="checkin.image" :alt="checkin.destination" />
          <div class="checkin-info">
            <h3 class="checkin-title">{{ checkin.destination }}</h3>
            <div class="checkin-meta">
              <span class="checkin-date"><span class="icon icon-calendar"></span> {{ checkin.date }}</span>
              <span class="checkin-rating">
                <span class="icon icon-star star-active"></span> {{ checkin.rating }}/5
              </span>
            </div>
            <p class="checkin-comment">{{ checkin.comment }}</p>
          </div>
        </div>
        <div v-if="store.checkins.length === 0" class="empty-state">
          <p class="empty-icon"><span class="icon icon-location"></span></p>
          <p class="empty-text">还没有打卡记录，快去探索小众旅行地吧！</p>
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'favorites'" class="content-section">
      <div class="favorites-list">
        <div
          v-for="favorite in store.favorites"
          :key="favorite.id"
          class="favorite-card card-clickable"
          @click="showFavoriteDetail(favorite.id)"
        >
          <img class="favorite-image" :src="favorite.image" :alt="favorite.title" />
          <div class="favorite-info">
            <h3 class="favorite-title">{{ favorite.title }}</h3>
            <p class="favorite-author">by {{ favorite.author }}</p>
            <p class="favorite-destination"><span class="icon icon-location"></span> {{ favorite.destination }}</p>
            <p class="favorite-time">收藏于 {{ favorite.collectedAt }}</p>
          </div>
        </div>
        <div v-if="store.favorites.length === 0" class="empty-state">
          <p class="empty-icon"><span class="icon icon-star"></span></p>
          <p class="empty-text">还没有收藏攻略，去发现喜欢的内容吧！</p>
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'plans'" class="content-section">
      <div class="plans-header">
        <button class="create-plan-btn" @click="toggleModal">
          <span class="icon icon-plus"></span> 创建旅行计划
        </button>
      </div>
      
      <div class="plans-list">
        <div
          v-for="plan in store.travelPlans"
          :key="plan.id"
          class="plan-card"
        >
          <div class="plan-header">
            <h3 class="plan-title">{{ plan.destination }}</h3>
            <span class="plan-status" :class="plan.status">
              {{ plan.status === 'upcoming' ? '即将出发' : '计划中' }}
            </span>
          </div>
          <div class="plan-info">
            <p class="plan-date"><span class="icon icon-calendar"></span> {{ plan.startDate }} - {{ plan.endDate }}</p>
            <p class="plan-days"><span class="icon icon-clock"></span> 共 {{ plan.days }} 天</p>
          </div>
          <div class="plan-actions">
            <button 
              class="action-btn reminder-btn"
              :class="{ active: plan.hasReminder }"
              @click="toggleReminder(plan.id)"
            >
              <span class="icon" :class="plan.hasReminder ? 'icon-bell' : 'icon-bell-off'"></span>
              {{ plan.hasReminder ? '提醒已开启' : '开启提醒' }}
            </button>
            <button class="action-btn edit-btn"><span class="icon icon-edit"></span> 编辑</button>
            <button class="action-btn delete-btn" @click="deletePlan(plan.id)">
              <span class="icon icon-trash"></span> 删除
            </button>
          </div>
        </div>
        <div v-if="store.travelPlans.length === 0" class="empty-state">
          <p class="empty-icon"><span class="icon icon-map"></span></p>
          <p class="empty-text">还没有旅行计划，快来创建一个吧！</p>
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'guides'" class="content-section">
      <div class="guides-list">
        <div
          v-for="guide in store.userGuides"
          :key="guide.id"
          class="guide-card card-clickable"
          @click="showGuideDetail(guide.id)"
        >
          <img class="guide-image" :src="guide.image" :alt="guide.title" />
          <div class="guide-info">
            <h3 class="guide-title">{{ guide.title }}</h3>
            <div class="guide-stats">
              <span><span class="icon" :class="guide.isLiked ? 'icon-heart heart-active' : 'icon-heart'"></span> {{ guide.likes }}</span>
              <span><span class="icon icon-comment"></span> {{ guide.comments }}</span>
            </div>
            <p class="guide-time">发布于 {{ guide.createdAt }}</p>
          </div>
        </div>
        <div v-if="store.userGuides.length === 0" class="empty-state">
          <p class="empty-icon"><span class="icon icon-pencil"></span></p>
          <p class="empty-text">还没有发布攻略，去分享你的旅行经验吧！</p>
        </div>
      </div>
    </div>

    <div class="guides-service-section">
      <div class="section-header">
        <h2 class="section-title"><span class="icon icon-map"></span> 当地向导服务</h2>
        <p class="section-desc">对接小众旅行地当地向导，提供精准讲解服务</p>
      </div>
      
      <div class="guides-service-list">
        <div
          v-for="guide in guidesList"
          :key="guide.id"
          class="guide-service-card"
          @click="showGuideServiceDetail(guide.id)"
        >
          <div class="guide-service-header">
            <div class="guide-service-avatar">{{ guide.avatar }}</div>
            <div class="guide-service-info">
              <h3 class="guide-service-name">{{ guide.name }}</h3>
              <p class="guide-service-specialty">{{ guide.specialty }}</p>
            </div>
          </div>
          <p class="guide-service-desc">{{ guide.description }}</p>
          <div class="guide-service-footer">
            <div class="guide-service-rating">
              <span class="icon icon-star star-active"></span>
              <span class="rating-score">{{ guide.rating }}</span>
              <span class="rating-count">({{ guide.reviews }}条评价)</span>
            </div>
            <span class="guide-service-price">{{ guide.price }}</span>
          </div>
        </div>
      </div>
    </div>

    <div v-if="showCreatePlanModal" class="create-modal" @click.self="toggleModal">
      <div class="create-content">
        <div class="modal-header">
          <h3>创建旅行计划</h3>
          <button class="close-btn" @click="toggleModal"><span class="icon icon-close"></span></button>
        </div>
        
        <div class="form-section">
          <label class="form-label">目的地</label>
          <input 
            v-model="newPlan.destination" 
            type="text" 
            class="form-input" 
            placeholder="例如：云南雨崩村" 
          />
        </div>

        <div class="form-section">
          <label class="form-label">出发日期</label>
          <div class="date-input-wrapper" @click="focusDateInput('startDate')">
            <input 
              id="startDate"
              v-model="newPlan.startDate" 
              type="date" 
              class="form-input date-input" 
            />
          </div>
        </div>

        <div class="form-section">
          <label class="form-label">结束日期</label>
          <div class="date-input-wrapper" @click="focusDateInput('endDate')">
            <input 
              id="endDate"
              v-model="newPlan.endDate" 
              type="date" 
              class="form-input date-input" 
            />
          </div>
        </div>

        <div class="form-section">
          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="newPlan.hasReminder"
            />
            开启出行提醒
          </label>
        </div>

        <div class="modal-footer">
          <button class="cancel-btn" @click="toggleModal">取消</button>
          <button class="submit-btn" @click="submitPlan">创建计划</button>
        </div>
      </div>
    </div>

    <div v-if="selectedDetailType && selectedDetailId" class="detail-modal" @click="closeDetail">
      <div class="detail-content" @click.stop>
        <button class="close-btn" @click="closeDetail"><span class="icon icon-close"></span></button>
        
        <template v-if="selectedDetailType === 'checkin' && selectedCheckin">
          <img 
            class="detail-image" 
            :src="selectedCheckin.image" 
            :alt="selectedCheckin.destination" 
          />
          <div class="detail-body">
            <div class="detail-section">
              <h2 class="detail-title">{{ selectedCheckin.destination }}</h2>
            </div>
            <div class="detail-section">
              <h4><span class="icon icon-calendar"></span> 打卡日期</h4>
              <p>{{ selectedCheckin.date }}</p>
            </div>
            <div class="detail-section">
              <h4><span class="icon icon-star star-active"></span> 评分</h4>
              <p>{{ selectedCheckin.rating }}/5 分</p>
            </div>
            <div class="detail-section">
              <h4><span class="icon icon-comment"></span> 打卡评价</h4>
              <p>{{ selectedCheckin.comment }}</p>
            </div>
          </div>
        </template>

        <template v-else-if="(selectedDetailType === 'favorite' || selectedDetailType === 'guide') && getCurrentGuide()">
          <div class="detail-header">
            <h2>{{ getCurrentGuide()?.title }}</h2>
            <div class="detail-meta">
              <span class="detail-author">
                {{ getCurrentGuide()?.avatar }}
                {{ getCurrentGuide()?.author }}
              </span>
              <span class="detail-time">{{ getCurrentGuide()?.createdAt }}</span>
            </div>
          </div>
          <img 
            class="detail-image" 
            :src="getCurrentGuide()?.image" 
            :alt="getCurrentGuide()?.title" 
          />
          <div class="detail-body">
            <div class="detail-section">
              <h4><span class="icon icon-location"></span> 目的地</h4>
              <p>{{ getCurrentGuide()?.destination }}</p>
            </div>

            <div class="detail-section">
              <h4><span class="icon icon-guide"></span> 攻略内容</h4>
              <p>{{ getCurrentGuide()?.description }}</p>
            </div>

            <div v-if="getCurrentGuide()?.routePlanning" class="detail-section">
              <h4><span class="icon icon-map"></span> 路线规划</h4>
              <p>{{ getCurrentGuide()?.routePlanning }}</p>
            </div>

            <div v-if="getCurrentGuide()?.accommodation" class="detail-section">
              <h4><span class="icon icon-home"></span> 住宿推荐</h4>
              <p>{{ getCurrentGuide()?.accommodation }}</p>
            </div>

            <div v-if="getCurrentGuide()?.tips" class="detail-section">
              <h4><span class="icon icon-warning"></span> 避坑指南</h4>
              <p>{{ getCurrentGuide()?.tips }}</p>
            </div>

            <div v-if="currentGuide && currentGuide.commentList && currentGuide.commentList.length > 0" class="detail-section comments-section">
              <h4><span class="icon icon-comment"></span> 评论 ({{ currentGuide.commentList?.length }})</h4>
              <div class="comments-list">
                <div 
                  v-for="comment in (currentGuide.commentList || [])" 
                  :key="comment.id"
                  class="comment-item"
                >
                  <div class="comment-header">
                    <span class="comment-author">
                      <span class="icon icon-user"></span> {{ comment.author }}
                    </span>
                    <span class="comment-time">{{ comment.createdAt }}</span>
                  </div>
                  <p class="comment-content">{{ comment.content }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="detail-footer">
            <button 
              class="like-btn" 
              :class="{ active: getCurrentGuide()?.isLiked }"
              @click="handleLike($event)"
            >
              <span class="icon" :class="getCurrentGuide()?.isLiked ? 'icon-heart heart-active' : 'icon-heart'"></span>
              {{ getCurrentGuide()?.likes }} 点赞
            </button>
            <button class="comment-btn">
              <span class="icon icon-comment"></span>
              {{ getCurrentGuide()?.comments }} 评论
            </button>
            <button 
              class="collect-btn"
              :class="{ active: getCurrentGuide()?.isFavorited }"
              @click="handleFavorite($event)"
            >
              <span class="icon" :class="getCurrentGuide()?.isFavorited ? 'icon-star star-active' : 'icon-star'"></span>
              {{ getCurrentGuide()?.isFavorited ? '已收藏' : '收藏' }}
            </button>
          </div>
        </template>
      </div>
    </div>

    <div v-if="selectedGuideService !== null" class="detail-modal" @click="closeGuideServiceDetail">
      <div class="detail-content" @click.stop>
        <button class="close-btn" @click="closeGuideServiceDetail"><span class="icon icon-close"></span></button>
        <div class="detail-header">
          <div class="guide-service-avatar">{{ guidesList.find(g => g.id === selectedGuideService)?.avatar }}</div>
          <div>
            <h2>{{ guidesList.find(g => g.id === selectedGuideService)?.name }}</h2>
            <p class="guide-service-specialty">{{ guidesList.find(g => g.id === selectedGuideService)?.specialty }}</p>
          </div>
        </div>
        <div class="detail-body">
          <div class="detail-section">
            <h4><span class="icon icon-pencil"></span> 个人简介</h4>
            <p>{{ guidesList.find(g => g.id === selectedGuideService)?.description }}</p>
          </div>
          <div class="detail-section">
            <h4><span class="icon icon-star star-active"></span> 用户评价</h4>
            <div class="rating-display">
              <span class="rating-score">{{ guidesList.find(g => g.id === selectedGuideService)?.rating }}</span>
              <span class="rating-count">共 {{ guidesList.find(g => g.id === selectedGuideService)?.reviews }} 条评价</span>
            </div>
          </div>
          <div class="detail-section">
            <h4><span class="icon icon-user"></span> 服务价格</h4>
            <p class="price-highlight">{{ guidesList.find(g => g.id === selectedGuideService)?.price }}</p>
          </div>
        </div>
        <div class="detail-footer">
          <button class="contact-btn"><span class="icon icon-phone"></span> 联系向导</button>
          <button class="book-btn"><span class="icon icon-check"></span> 立即预约</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.my-view {
  padding: 20px;
  padding-bottom: 80px;
}

.profile-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.profile-info {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.avatar {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  color: white;
}

.profile-details {
  flex: 1;
}

.username {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.profile-stats {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.highlight {
  color: #3b82f6;
  font-weight: 600;
}

.edit-btn {
  width: 100%;
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: white;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.edit-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}

.tabs-section {
  margin-bottom: 20px;
}

.tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tab-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: white;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  color: #3b82f6;
}

.tab-btn.active {
  background: #3b82f6;
  color: white;
}

.content-section {
  margin-bottom: 24px;
}

.checkins-list,
.favorites-list,
.plans-list,
.guides-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.checkin-card,
.favorite-card,
.guide-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.card-clickable {
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.card-clickable:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.checkin-image,
.favorite-image,
.guide-image {
  width: 120px;
  height: 90px;
  border-radius: 8px;
  object-fit: cover;
}

.checkin-info,
.favorite-info,
.guide-info {
  flex: 1;
}

.checkin-title,
.favorite-title,
.guide-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.checkin-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
  font-size: 12px;
  color: #999;
}

.checkin-meta .icon {
  margin-right: 2px;
}

.checkin-comment {
  font-size: 14px;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

.favorite-author {
  font-size: 12px;
  color: #999;
  margin: 0 0 4px 0;
}

.favorite-destination {
  font-size: 13px;
  color: #666;
  margin: 0 0 4px 0;
  display: flex;
  align-items: center;
  gap: 4px;
}

.favorite-time {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.guide-stats {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
  font-size: 13px;
  color: #666;
}

.guide-stats .icon {
  margin-right: 2px;
}

.guide-time {
  font-size: 12px;
  color: #999;
  margin: 0;
}

.plans-header {
  margin-bottom: 16px;
}

.create-plan-btn {
  padding: 12px 24px;
  background: #3b82f6;
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.create-plan-btn:hover {
  background: #2563eb;
}

.plan-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.plan-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.plan-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.plan-status {
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.plan-status.upcoming {
  background: #dcfce7;
  color: #166534;
}

.plan-status.planning {
  background: #dbeafe;
  color: #1e40af;
}

.plan-info {
  margin-bottom: 16px;
}

.plan-date,
.plan-days {
  font-size: 14px;
  color: #666;
  margin: 4px 0;
  display: flex;
  align-items: center;
  gap: 4px;
}

.plan-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.action-btn {
  padding: 8px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  background: white;
  color: #666;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.action-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}

.reminder-btn.active {
  background: #fef3c7;
  border-color: #f59e0b;
  color: #92400e;
}

.delete-btn:hover {
  border-color: #ef4444;
  color: #ef4444;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
}

.empty-icon {
  font-size: 48px;
  margin: 0 0 16px 0;
}

.empty-text {
  font-size: 14px;
  margin: 0;
}

.guides-service-section {
  margin-top: 32px;
}

.section-header {
  margin-bottom: 20px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 6px;
}

.section-desc {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.guides-service-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.guide-service-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.guide-service-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.guide-service-header {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.guide-service-avatar {
  width: 56px;
  height: 56px;
  background: #f0f0f0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
}

.guide-service-info {
  flex: 1;
}

.guide-service-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 4px 0;
}

.guide-service-specialty {
  font-size: 13px;
  color: #666;
  margin: 0;
}

.guide-service-desc {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
  margin: 0 0 16px 0;
}

.guide-service-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.guide-service-rating {
  display: flex;
  align-items: center;
  gap: 4px;
}

.rating-score {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.rating-count {
  font-size: 12px;
  color: #999;
}

.guide-service-price {
  font-size: 14px;
  font-weight: 600;
  color: #3b82f6;
}

.create-modal,
.detail-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.create-content,
.detail-content {
  background: white;
  border-radius: 16px;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
  width: 100%;
  position: relative;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e0e0e0;
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.close-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: #f0f0f0;
  color: #666;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  background: #e0e0e0;
}

.form-section {
  padding: 16px 24px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s ease;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: #3b82f6;
}

.date-input-wrapper {
  cursor: pointer;
}

.date-input {
  cursor: pointer;
  width: 100%;
}

.date-input::-webkit-calendar-picker-indicator {
  cursor: pointer;
  padding: 4px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

.checkbox-label input {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.modal-footer {
  display: flex;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid #e0e0e0;
}

.cancel-btn {
  flex: 1;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: white;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.cancel-btn:hover {
  background: #f5f5f5;
}

.submit-btn {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: #3b82f6;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease;
}

.submit-btn:hover {
  background: #2563eb;
}

.detail-content .close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 10;
}

.detail-header {
  padding: 24px 24px 16px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.detail-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.detail-title {
  font-size: 22px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.detail-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.detail-author {
  font-size: 14px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 8px;
}

.detail-time {
  font-size: 12px;
  color: #999;
}

.detail-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

.detail-body {
  padding: 0 24px 24px;
}

.detail-section {
  margin-bottom: 20px;
}

.detail-section h4 {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
  display: flex;
  align-items: center;
  gap: 6px;
}

.detail-section p {
  font-size: 14px;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

.comments-section {
  border-top: 1px solid #f0f0f0;
  padding-top: 20px;
  margin-top: 20px;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.comment-item {
  background: #f9f9f9;
  padding: 12px;
  border-radius: 8px;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.comment-author {
  font-size: 13px;
  font-weight: 500;
  color: #333;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.comment-time {
  font-size: 12px;
  color: #999;
}

.comment-content {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

.rating-display {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rating-display .rating-score {
  font-size: 24px;
  color: #fbbf24;
}

.price-highlight {
  font-size: 18px !important;
  font-weight: 600 !important;
  color: #3b82f6 !important;
}

.detail-footer {
  display: flex;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid #e0e0e0;
}

.like-btn,
.comment-btn,
.collect-btn,
.contact-btn,
.book-btn {
  flex: 1;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: white;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.like-btn:hover,
.comment-btn:hover,
.collect-btn:hover {
  background: #f5f5f5;
  border-color: #3b82f6;
  color: #3b82f6;
}

.like-btn.active {
  border-color: #fecaca;
  background: #fef2f2;
  color: #ef4444;
}

.collect-btn.active {
  border-color: #fde68a;
  background: #fffbeb;
  color: #f59e0b;
}

.contact-btn {
  border-color: #3b82f6;
  color: #3b82f6;
}

.contact-btn:hover {
  background: #eff6ff;
}

.book-btn {
  border: none;
  background: #3b82f6;
  color: white;
}

.book-btn:hover {
  background: #2563eb;
}
</style>
