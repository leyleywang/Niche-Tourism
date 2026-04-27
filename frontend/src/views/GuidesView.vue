<script setup lang="ts">
import { ref } from 'vue'

const showCreateModal = ref(false)
const selectedGuide = ref<number | null>(null)

const guides = ref([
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
    createdAt: '3天前'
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
    createdAt: '5天前'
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
    createdAt: '1周前'
  }
])

const newGuide = ref({
  title: '',
  destination: '',
  routePlanning: '',
  accommodation: '',
  tips: '',
  hasCompanionInvite: false
})

const toggleModal = () => {
  showCreateModal.value = !showCreateModal.value
}

const submitGuide = () => {
  if (newGuide.value.title && newGuide.value.destination) {
    guides.value.unshift({
      id: Date.now(),
      title: newGuide.value.title,
      author: '我',
      avatar: '👤',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=travel%20adventure%20beautiful%20landscape%20nature%20discovery&image_size=square_hd',
      description: newGuide.value.routePlanning || '分享我的旅行体验',
      destination: newGuide.value.destination,
      likes: 0,
      comments: 0,
      hasCompanionInvite: newGuide.value.hasCompanionInvite,
      createdAt: '刚刚'
    })
    toggleModal()
    newGuide.value = {
      title: '',
      destination: '',
      routePlanning: '',
      accommodation: '',
      tips: '',
      hasCompanionInvite: false
    }
  }
}

const showDetail = (id: number) => {
  selectedGuide.value = id
}

const closeDetail = () => {
  selectedGuide.value = null
}
</script>

<template>
  <div class="guides-view">
    <div class="guides-header">
      <h2 class="section-title">旅行攻略</h2>
      <button class="create-btn" @click="toggleModal">
        ✏️ 发布攻略
      </button>
    </div>

    <div class="guides-list">
      <div
        v-for="guide in guides"
        :key="guide.id"
        class="guide-card"
        @click="showDetail(guide.id)"
      >
        <div class="guide-image">
          <img :src="guide.image" :alt="guide.title" />
          <div v-if="guide.hasCompanionInvite" class="companion-badge">
            👥 同行邀约
          </div>
        </div>
        <div class="guide-content">
          <h3 class="guide-title">{{ guide.title }}</h3>
          <div class="guide-meta">
            <span class="guide-destination">📍 {{ guide.destination }}</span>
            <span class="guide-time">{{ guide.createdAt }}</span>
          </div>
          <p class="guide-desc">{{ guide.description }}</p>
          <div class="guide-footer">
            <div class="guide-author">
              <span class="author-avatar">{{ guide.avatar }}</span>
              <span class="author-name">{{ guide.author }}</span>
            </div>
            <div class="guide-stats">
              <span class="stat">❤️ {{ guide.likes }}</span>
              <span class="stat">💬 {{ guide.comments }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="showCreateModal" class="create-modal">
      <div class="create-content">
        <div class="modal-header">
          <h3>发布旅行攻略</h3>
          <button class="close-btn" @click="toggleModal">✕</button>
        </div>
        
        <div class="form-section">
          <label class="form-label">攻略标题</label>
          <input 
            v-model="newGuide.title" 
            type="text" 
            class="form-input" 
            placeholder="给你的攻略起个吸引人的标题" 
          />
        </div>

        <div class="form-section">
          <label class="form-label">目的地</label>
          <input 
            v-model="newGuide.destination" 
            type="text" 
            class="form-input" 
            placeholder="例如：云南沙溪古镇" 
          />
        </div>

        <div class="form-section">
          <label class="form-label">路线规划</label>
          <textarea 
            v-model="newGuide.routePlanning" 
            class="form-textarea" 
            placeholder="分享你的行程安排、每日路线..."
            rows="3"
          ></textarea>
        </div>

        <div class="form-section">
          <label class="form-label">住宿推荐</label>
          <textarea 
            v-model="newGuide.accommodation" 
            class="form-textarea" 
            placeholder="推荐你住过的好地方、民宿、酒店..."
            rows="3"
          ></textarea>
        </div>

        <div class="form-section">
          <label class="form-label">避坑指南</label>
          <textarea 
            v-model="newGuide.tips" 
            class="form-textarea" 
            placeholder="分享你的经验教训，帮助其他旅行者避坑..."
            rows="3"
          ></textarea>
        </div>

        <div class="form-section">
          <label class="checkbox-label">
            <input 
              type="checkbox" 
              v-model="newGuide.hasCompanionInvite"
            />
            开启同行邀约（让同好找到你）
          </label>
        </div>

        <div class="form-section">
          <label class="form-label">上传实拍照片/视频</label>
          <div class="upload-area">
            <div class="upload-placeholder">
              <span class="upload-icon">📷</span>
              <p>点击或拖拽上传</p>
              <p class="upload-hint">支持 JPG、PNG、MP4 格式</p>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button class="cancel-btn" @click="toggleModal">取消</button>
          <button class="submit-btn" @click="submitGuide">发布攻略</button>
        </div>
      </div>
    </div>

    <div v-if="selectedGuide !== null" class="detail-modal" @click="closeDetail">
      <div class="detail-content" @click.stop>
        <button class="close-btn" @click="closeDetail">✕</button>
        <div class="detail-header">
          <h2>{{ guides.find(g => g.id === selectedGuide)?.title }}</h2>
          <div class="detail-meta">
            <span class="detail-author">
              {{ guides.find(g => g.id === selectedGuide)?.avatar }}
              {{ guides.find(g => g.id === selectedGuide)?.author }}
            </span>
            <span class="detail-time">{{ guides.find(g => g.id === selectedGuide)?.createdAt }}</span>
          </div>
        </div>
        <img 
          class="detail-image" 
          :src="guides.find(g => g.id === selectedGuide)?.image" 
          :alt="guides.find(g => g.id === selectedGuide)?.title" 
        />
        <div class="detail-body">
          <div class="detail-section">
            <h4>📍 目的地</h4>
            <p>{{ guides.find(g => g.id === selectedGuide)?.destination }}</p>
          </div>

          <div class="detail-section">
            <h4>📝 攻略内容</h4>
            <p>{{ guides.find(g => g.id === selectedGuide)?.description }}</p>
          </div>

          <div v-if="guides.find(g => g.id === selectedGuide)?.hasCompanionInvite" class="companion-section">
            <h4>👥 同行邀约</h4>
            <p>作者正在寻找同好一起前往，点击下方按钮联系TA</p>
            <button class="companion-btn">发起同行邀约</button>
          </div>
        </div>
        <div class="detail-footer">
          <button class="like-btn">❤️ {{ guides.find(g => g.id === selectedGuide)?.likes }} 点赞</button>
          <button class="comment-btn">💬 {{ guides.find(g => g.id === selectedGuide)?.comments }} 评论</button>
          <button class="collect-btn">⭐ 收藏</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.guides-view {
  padding: 20px;
  padding-bottom: 80px;
}

.guides-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.create-btn {
  padding: 10px 20px;
  background: #3b82f6;
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease;
}

.create-btn:hover {
  background: #2563eb;
}

.guides-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.guide-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}

.guide-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.guide-image {
  position: relative;
  height: 200px;
}

.guide-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.companion-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(234, 88, 12, 0.9);
  color: white;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.guide-content {
  padding: 16px;
}

.guide-title {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.guide-meta {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
  font-size: 12px;
  color: #999;
}

.guide-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin: 0 0 16px 0;
}

.guide-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.guide-author {
  display: flex;
  align-items: center;
  gap: 8px;
}

.author-avatar {
  font-size: 24px;
}

.author-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.guide-stats {
  display: flex;
  gap: 16px;
}

.stat {
  font-size: 12px;
  color: #999;
}

.create-modal {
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

.create-content {
  background: white;
  border-radius: 16px;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  width: 100%;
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

.form-textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  resize: vertical;
  min-height: 80px;
  transition: border-color 0.2s ease;
  box-sizing: border-box;
}

.form-textarea:focus {
  border-color: #3b82f6;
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

.upload-area {
  border: 2px dashed #e0e0e0;
  border-radius: 8px;
  padding: 32px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.upload-area:hover {
  border-color: #3b82f6;
}

.upload-placeholder {
  color: #999;
}

.upload-icon {
  font-size: 40px;
  display: block;
  margin-bottom: 8px;
}

.upload-placeholder p {
  margin: 4px 0;
  font-size: 14px;
}

.upload-hint {
  font-size: 12px !important;
  color: #bbb;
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

.detail-content .close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  z-index: 10;
}

.detail-header {
  padding: 24px 24px 16px;
}

.detail-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0 0 12px 0;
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
  padding: 24px;
}

.detail-section {
  margin-bottom: 20px;
}

.detail-section h4 {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.detail-section p {
  font-size: 14px;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

.companion-section {
  background: #fff7ed;
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid #f97316;
}

.companion-section h4 {
  color: #ea580c;
}

.companion-btn {
  margin-top: 12px;
  padding: 10px 20px;
  background: #f97316;
  border: none;
  border-radius: 6px;
  color: white;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.companion-btn:hover {
  background: #ea580c;
}

.detail-footer {
  display: flex;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid #e0e0e0;
}

.like-btn,
.comment-btn,
.collect-btn {
  flex: 1;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: white;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.like-btn:hover,
.comment-btn:hover,
.collect-btn:hover {
  background: #f5f5f5;
  border-color: #3b82f6;
  color: #3b82f6;
}
</style>