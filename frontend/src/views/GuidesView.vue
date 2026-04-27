<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAppStore, type Guide, type Comment } from '../stores/appStore'

const store = useAppStore()

const showCreateModal = ref(false)
const selectedGuideId = ref<number | null>(null)
const showCommentInput = ref(false)
const newComment = ref('')
const shareSuccess = ref(false)

const newGuide = ref({
  title: '',
  destination: '',
  routePlanning: '',
  accommodation: '',
  tips: '',
  hasCompanionInvite: false,
  image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=travel%20adventure%20beautiful%20landscape%20nature%20discovery&image_size=square_hd',
  description: ''
})

const selectedGuide = computed<Guide | undefined>(() => {
  if (selectedGuideId.value === null) return undefined
  return store.getGuideById(selectedGuideId.value)
})

const toggleModal = () => {
  showCreateModal.value = !showCreateModal.value
}

const submitGuide = () => {
  if (!newGuide.value.title || !newGuide.value.destination) {
    return
  }
  
  store.addGuide({
    title: newGuide.value.title,
    destination: newGuide.value.destination,
    image: newGuide.value.image,
    description: newGuide.value.routePlanning || '分享我的旅行体验',
    hasCompanionInvite: newGuide.value.hasCompanionInvite,
    routePlanning: newGuide.value.routePlanning,
    accommodation: newGuide.value.accommodation,
    tips: newGuide.value.tips
  })
  
  toggleModal()
  newGuide.value = {
    title: '',
    destination: '',
    routePlanning: '',
    accommodation: '',
    tips: '',
    hasCompanionInvite: false,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=travel%20adventure%20beautiful%20landscape%20nature%20discovery&image_size=square_hd',
    description: ''
  }
}

const showDetail = (id: number, e?: Event) => {
  if (e) e.stopPropagation()
  selectedGuideId.value = id
  showCommentInput.value = false
  newComment.value = ''
}

const closeDetail = () => {
  selectedGuideId.value = null
  showCommentInput.value = false
  newComment.value = ''
}

const handleLike = (e: Event) => {
  e.stopPropagation()
  if (selectedGuideId.value !== null) {
    store.toggleLike(selectedGuideId.value)
  }
}

const handleFavorite = (e: Event) => {
  e.stopPropagation()
  if (selectedGuide.value) {
    store.toggleFavorite(selectedGuide.value)
  }
}

const toggleCommentInput = (e: Event) => {
  e.stopPropagation()
  showCommentInput.value = !showCommentInput.value
}

const submitComment = (e: Event) => {
  e.stopPropagation()
  if (!newComment.value.trim() || selectedGuideId.value === null) return
  
  store.addComment(selectedGuideId.value, newComment.value.trim())
  newComment.value = ''
  showCommentInput.value = false
}

const handleShareCompanion = (e: Event) => {
  e.stopPropagation()
  if (!selectedGuide.value) return
  
  const shareText = store.shareCompanionInvite(selectedGuide.value)
  
  if (navigator.share) {
    navigator.share({
      title: '同行邀约',
      text: shareText
    }).catch(() => {
      copyToClipboard(shareText)
    })
  } else {
    copyToClipboard(shareText)
  }
}

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text).then(() => {
    shareSuccess.value = true
    setTimeout(() => {
      shareSuccess.value = false
    }, 2000)
  })
}
</script>

<template>
  <div class="guides-view">
    <div class="guides-header">
      <h2 class="section-title">旅行攻略</h2>
      <button class="create-btn" @click="toggleModal">
        <span class="icon icon-pencil"></span> 发布攻略
      </button>
    </div>

    <div class="guides-list">
      <div
        v-for="guide in store.allGuides"
        :key="guide.id"
        class="guide-card"
        @click="showDetail(guide.id)"
      >
        <div class="guide-image">
          <img :src="guide.image" :alt="guide.title" />
          <div v-if="guide.hasCompanionInvite" class="companion-badge">
            <span class="icon icon-group"></span> 同行邀约
          </div>
          <div v-if="guide.isFavorited" class="favorite-badge">
            <span class="icon icon-star star-active"></span>
          </div>
        </div>
        <div class="guide-content">
          <h3 class="guide-title">{{ guide.title }}</h3>
          <div class="guide-meta">
            <span class="guide-destination"><span class="icon icon-location"></span> {{ guide.destination }}</span>
            <span class="guide-time">{{ guide.createdAt }}</span>
          </div>
          <p class="guide-desc">{{ guide.description }}</p>
          <div class="guide-footer">
            <div class="guide-author">
              <span class="author-avatar">{{ guide.avatar }}</span>
              <span class="author-name">{{ guide.author }}</span>
            </div>
            <div class="guide-stats">
              <span class="stat" :class="{ liked: guide.isLiked }">
                <span class="icon" :class="guide.isLiked ? 'icon-heart heart-active' : 'icon-heart'"></span> {{ guide.likes }}
              </span>
              <span class="stat">
                <span class="icon icon-comment"></span> {{ guide.comments }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="showCreateModal" class="create-modal" @click.self="toggleModal">
      <div class="create-content">
        <div class="modal-header">
          <h3>发布旅行攻略</h3>
          <button class="close-btn" @click="toggleModal"><span class="icon icon-close"></span></button>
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
              <span class="icon icon-camera"></span>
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

    <div v-if="selectedGuideId !== null" class="detail-modal" @click="closeDetail">
      <div class="detail-content" @click.stop>
        <button class="close-btn" @click="closeDetail"><span class="icon icon-close"></span></button>
        <div class="detail-header">
          <h2>{{ selectedGuide?.title }}</h2>
          <div class="detail-meta">
            <span class="detail-author">
              {{ selectedGuide?.avatar }}
              {{ selectedGuide?.author }}
            </span>
            <span class="detail-time">{{ selectedGuide?.createdAt }}</span>
          </div>
        </div>
        <img 
          class="detail-image" 
          :src="selectedGuide?.image" 
          :alt="selectedGuide?.title" 
        />
        <div class="detail-body">
          <div class="detail-section">
            <h4><span class="icon icon-location"></span> 目的地</h4>
            <p>{{ selectedGuide?.destination }}</p>
          </div>

          <div class="detail-section">
            <h4><span class="icon icon-guide"></span> 攻略内容</h4>
            <p>{{ selectedGuide?.description }}</p>
          </div>

          <div v-if="selectedGuide?.routePlanning" class="detail-section">
            <h4><span class="icon icon-map"></span> 路线规划</h4>
            <p>{{ selectedGuide.routePlanning }}</p>
          </div>

          <div v-if="selectedGuide?.accommodation" class="detail-section">
            <h4><span class="icon icon-home"></span> 住宿推荐</h4>
            <p>{{ selectedGuide.accommodation }}</p>
          </div>

          <div v-if="selectedGuide?.tips" class="detail-section">
            <h4><span class="icon icon-warning"></span> 避坑指南</h4>
            <p>{{ selectedGuide.tips }}</p>
          </div>

          <div v-if="selectedGuide?.hasCompanionInvite" class="companion-section">
            <h4><span class="icon icon-group"></span> 同行邀约</h4>
            <p>作者正在寻找同好一起前往，点击下方按钮联系TA</p>
            <button class="companion-btn" @click="handleShareCompanion($event)">
              <span v-if="!shareSuccess"><span class="icon icon-share"></span> 分享邀请</span>
              <span v-else><span class="icon icon-check"></span> 已复制到剪贴板</span>
            </button>
          </div>

          <div v-if="selectedGuide?.commentList && selectedGuide.commentList.length > 0" class="detail-section comments-section">
            <h4><span class="icon icon-comment"></span> 评论 ({{ selectedGuide.commentList.length }})</h4>
            <div class="comments-list">
              <div 
                v-for="comment in selectedGuide.commentList" 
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

          <div v-if="showCommentInput" class="comment-input-section">
            <textarea 
              v-model="newComment"
              class="comment-input"
              placeholder="写下你的评论..."
              rows="2"
              @click.stop
            ></textarea>
            <div class="comment-actions">
              <button class="comment-cancel" @click="showCommentInput = false">取消</button>
              <button class="comment-submit" @click="submitComment($event)" :disabled="!newComment.trim()">发送</button>
            </div>
          </div>
        </div>
        <div class="detail-footer">
          <button 
            class="like-btn" 
            :class="{ active: selectedGuide?.isLiked }"
            @click="handleLike($event)"
          >
            <span class="icon" :class="selectedGuide?.isLiked ? 'icon-heart heart-active' : 'icon-heart'"></span>
            {{ selectedGuide?.likes }} 点赞
          </button>
          <button 
            class="comment-btn"
            @click="toggleCommentInput($event)"
          >
            <span class="icon icon-comment"></span>
            {{ selectedGuide?.comments }} 评论
          </button>
          <button 
            class="collect-btn"
            :class="{ active: selectedGuide?.isFavorited }"
            @click="handleFavorite($event)"
          >
            <span class="icon" :class="selectedGuide?.isFavorited ? 'icon-star star-active' : 'icon-star'"></span>
            {{ selectedGuide?.isFavorited ? '已收藏' : '收藏' }}
          </button>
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
  display: inline-flex;
  align-items: center;
  gap: 6px;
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
  display: flex;
  align-items: center;
  gap: 4px;
}

.favorite-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(255, 255, 255, 0.9);
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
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

.guide-destination {
  display: inline-flex;
  align-items: center;
  gap: 4px;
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
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.stat.liked {
  color: #ef4444;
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

.upload-placeholder .icon {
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
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.companion-btn:hover {
  background: #ea580c;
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

.comment-input-section {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.comment-input {
  width: 100%;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  resize: none;
  outline: none;
  transition: border-color 0.2s ease;
  box-sizing: border-box;
}

.comment-input:focus {
  border-color: #3b82f6;
}

.comment-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}

.comment-cancel {
  padding: 8px 16px;
  border: none;
  background: transparent;
  color: #666;
  font-size: 14px;
  cursor: pointer;
}

.comment-submit {
  padding: 8px 20px;
  border: none;
  border-radius: 6px;
  background: #3b82f6;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease;
}

.comment-submit:hover:not(:disabled) {
  background: #2563eb;
}

.comment-submit:disabled {
  background: #93c5fd;
  cursor: not-allowed;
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
</style>
