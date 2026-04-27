<script setup lang="ts">
import { ref } from 'vue'
import { useAppStore } from '../stores/appStore'

const store = useAppStore()

const featuredGuides = ref([
  {
    id: 1,
    title: '云南小众古镇探秘之旅',
    author: '旅行达人小王',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20town%20yunnan%20stone%20roads%20traditional%20architecture%20morning%20mist&image_size=square_hd',
    description: '探访云南那些未被商业化的古镇，感受真正的慢生活。',
    likes: 234,
    comments: 56,
    isLiked: false,
    isFavorited: false
  },
  {
    id: 2,
    title: '浙江隐秘海岛三天两夜',
    author: '海岛控',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=secret%20island%20zhejiang%20blue%20sea%20white%20sand%20peaceful%20coastline&image_size=square_hd',
    description: '远离人群，在浙江的小众海岛上享受宁静假期。',
    likes: 189,
    comments: 42,
    isLiked: false,
    isFavorited: false
  },
  {
    id: 3,
    title: '川西徒步秘境路线',
    author: '户外探险家',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=western%20sichuan%20trekking%20snow%20mountains%20pristine%20nature%20hiking%20trail&image_size=square_hd',
    description: '深入川西腹地，发现那些只有当地人才知道的徒步路线。',
    likes: 312,
    comments: 78,
    isLiked: false,
    isFavorited: false
  }
])

const userShares = ref([
  {
    id: 1,
    user: '小明',
    avatar: '👨‍🦱',
    content: '刚从浙江衢山岛回来，人真的很少，海鲜超级新鲜！推荐大家去！',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=qushan%20island%20fishing%20village%20sunset%20sea%20peaceful%20scene&image_size=square_hd',
    location: '浙江衢山岛',
    time: '3小时前',
    likes: 45,
    isLiked: false
  },
  {
    id: 2,
    user: '背包客阿杰',
    avatar: '🎒',
    content: '云南沙溪古镇真的太舒服了，完全没有丽江的商业化。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shaxi%20ancient%20town%20yunnan%20peaceful%20streets%20traditional%20chinese%20buildings&image_size=square_hd',
    location: '云南沙溪古镇',
    time: '6小时前',
    likes: 78,
    isLiked: false
  }
])

const selectedItem = ref<number | null>(null)

const showDetail = (id: number) => {
  selectedItem.value = id
}

const closeDetail = () => {
  selectedItem.value = null
}

const toggleGuideLike = (guideId: number) => {
  const guide = featuredGuides.value.find(g => g.id === guideId)
  if (guide) {
    guide.isLiked = !guide.isLiked
    guide.likes += guide.isLiked ? 1 : -1
  }
}

const toggleGuideFavorite = (guideId: number) => {
  const guide = featuredGuides.value.find(g => g.id === guideId)
  if (guide) {
    guide.isFavorited = !guide.isFavorited
  }
}

const toggleShareLike = (shareId: number) => {
  const share = userShares.value.find(s => s.id === shareId)
  if (share) {
    share.isLiked = !share.isLiked
    share.likes += share.isLiked ? 1 : -1
  }
}
</script>

<template>
  <div class="home-view">
    <section class="featured-section">
      <div class="section-header">
        <h2 class="section-title"><span class="icon icon-guide"></span> 精选攻略</h2>
        <a href="#" class="section-more">查看更多</a>
      </div>
      <div class="featured-grid">
        <div
          v-for="guide in featuredGuides"
          :key="guide.id"
          class="featured-card"
          @click="showDetail(guide.id)"
        >
          <div class="featured-image">
            <img :src="guide.image" :alt="guide.title" />
          </div>
          <div class="featured-content">
            <h3 class="featured-title">{{ guide.title }}</h3>
            <p class="featured-author"><span class="icon icon-user"></span> {{ guide.author }}</p>
            <p class="featured-desc">{{ guide.description }}</p>
            <div class="featured-stats">
              <button 
                class="stat-btn" 
                @click.stop="toggleGuideLike(guide.id)"
                :class="{ active: guide.isLiked }"
              >
                <span class="icon icon-heart"></span>
                <span class="stat-text">{{ guide.likes }}</span>
              </button>
              <button class="stat-btn">
                <span class="icon icon-comment"></span>
                <span class="stat-text">{{ guide.comments }}</span>
              </button>
              <button 
                class="stat-btn" 
                @click.stop="toggleGuideFavorite(guide.id)"
                :class="{ active: guide.isFavorited }"
              >
                <span class="icon icon-star"></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="shares-section">
      <div class="section-header">
        <h2 class="section-title"><span class="icon icon-map"></span> 用户分享</h2>
        <a href="#" class="section-more">查看更多</a>
      </div>
      <div class="shares-list">
        <div
          v-for="share in userShares"
          :key="share.id"
          class="share-card"
        >
          <div class="share-header">
            <div class="share-avatar">{{ share.avatar }}</div>
            <div class="share-info">
              <div class="share-user">{{ share.user }}</div>
              <div class="share-meta">
                <span class="share-location">
                  <span class="icon icon-location"></span> {{ share.location }}
                </span>
                <span class="share-time">{{ share.time }}</span>
              </div>
            </div>
          </div>
          <p class="share-content">{{ share.content }}</p>
          <div v-if="share.image" class="share-image">
            <img :src="share.image" alt="分享图片" />
          </div>
          <div class="share-actions">
            <button 
              class="action-btn" 
              @click="toggleShareLike(share.id)"
              :class="{ active: share.isLiked }"
            >
              <span class="icon icon-heart"></span>
              {{ share.likes }}
            </button>
            <button class="action-btn">
              <span class="icon icon-comment"></span>
              评论
            </button>
            <button class="action-btn">
              <span class="icon icon-share"></span>
              分享
            </button>
          </div>
        </div>
      </div>
    </section>

    <div v-if="selectedItem !== null" class="detail-modal" @click="closeDetail">
      <div class="detail-content" @click.stop>
        <button class="close-btn" @click="closeDetail"><span class="icon icon-close"></span></button>
        <div class="detail-header">
          <h2>{{ featuredGuides.find(g => g.id === selectedItem)?.title }}</h2>
          <p class="detail-author"><span class="icon icon-user"></span> {{ featuredGuides.find(g => g.id === selectedItem)?.author }}</p>
        </div>
        <img 
          class="detail-image" 
          :src="featuredGuides.find(g => g.id === selectedItem)?.image" 
          alt="攻略图片" 
        />
        <div class="detail-body">
          <p>{{ featuredGuides.find(g => g.id === selectedItem)?.description }}</p>
          <h3><span class="icon icon-guide"></span> 路线规划</h3>
          <p>这里是详细的路线规划内容...</p>
          <h3><span class="icon icon-location"></span> 住宿推荐</h3>
          <p>这里是住宿推荐内容...</p>
          <h3><span class="icon icon-ticket"></span> 避坑指南</h3>
          <p>这里是避坑指南内容...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home-view {
  padding: 20px;
  padding-bottom: 80px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 6px;
}

.section-more {
  color: #3b82f6;
  text-decoration: none;
  font-size: 14px;
}

.featured-section {
  margin-bottom: 32px;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.featured-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.featured-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.featured-image {
  height: 180px;
  overflow: hidden;
}

.featured-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.featured-content {
  padding: 16px;
}

.featured-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.featured-author {
  font-size: 12px;
  color: #666;
  margin: 0 0 12px 0;
  display: flex;
  align-items: center;
  gap: 4px;
}

.featured-desc {
  font-size: 14px;
  color: #666;
  margin: 0 0 12px 0;
  line-height: 1.5;
}

.featured-stats {
  display: flex;
  gap: 12px;
}

.stat-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: #999;
  font-size: 12px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.stat-btn:hover {
  background: #f5f5f5;
}

.stat-btn.active {
  color: #ef4444;
}

.stat-btn.active .icon {
  color: #ef4444;
}

.stat-text {
  font-size: 12px;
}

.shares-section {
  margin-bottom: 20px;
}

.shares-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.share-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.share-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.share-avatar {
  width: 44px;
  height: 44px;
  background: #f0f0f0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.share-info {
  flex: 1;
}

.share-user {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.share-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: #999;
}

.share-location {
  display: flex;
  align-items: center;
  gap: 4px;
}

.share-content {
  font-size: 14px;
  color: #333;
  line-height: 1.6;
  margin-bottom: 12px;
}

.share-image {
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 12px;
}

.share-image img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.share-actions {
  display: flex;
  gap: 24px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  color: #666;
  font-size: 13px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: #f5f5f5;
}

.action-btn.active {
  color: #ef4444;
}

.action-btn.active .icon {
  color: #ef4444;
}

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

.detail-content {
  background: white;
  border-radius: 16px;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  width: 100%;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 16px;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
}

.detail-header {
  padding: 24px 24px 16px;
}

.detail-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.detail-author {
  font-size: 14px;
  color: #666;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 4px;
}

.detail-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

.detail-body {
  padding: 24px;
}

.detail-body h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 20px 0 12px 0;
  display: flex;
  align-items: center;
  gap: 6px;
}

.detail-body p {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 12px 0;
}
</style>
