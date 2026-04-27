<script setup lang="ts">
import { ref, computed } from 'vue'

const travelDays = ref<string[]>([])
const travelMethods = ref<string[]>([])
const categories = ref<string[]>([])

const dayOptions = [
  { value: '1', label: '1天' },
  { value: '2', label: '2天' },
  { value: '3', label: '3天' },
  { value: '4-7', label: '4-7天' },
  { value: '7+', label: '7天以上' }
]

const methodOptions = [
  { value: 'bus', label: '大巴' },
  { value: 'train', label: '火车' },
  { value: 'plane', label: '飞机' },
  { value: 'self-drive', label: '自驾' }
]

const categoryOptions = [
  { value: 'ancient-town', label: '小众古镇' },
  { value: 'hiking', label: '隐秘徒步路线' },
  { value: 'island', label: '小众海岛' }
]

const destinations = ref([
  {
    id: 1,
    name: '沙溪古镇',
    category: 'ancient-town',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shaxi%20ancient%20town%20yunnan%20peaceful%20traditional%20chinese%20architecture%20cobblestone%20streets&image_size=square_hd',
    description: '云南大理最安静的古镇，没有商业化的喧嚣，只有原始的白族风情。',
    location: '云南省大理白族自治州剑川县',
    transport: '从大理坐大巴约2小时，或自驾',
    bestTime: '3-5月、9-11月',
    ticket: '免费',
    days: '2-3天',
    methods: ['bus', 'self-drive'],
    rating: 4.8,
    reviews: 156
  },
  {
    id: 2,
    name: '衢山岛',
    category: 'island',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=qushan%20island%20zhejiang%20peaceful%20seaside%20fishing%20village%20wind%20turbines&image_size=square_hd',
    description: '浙江舟山群岛中最原生态的海岛，有最美的海上风车景观。',
    location: '浙江省舟山市岱山县',
    transport: '从上海/宁波坐大巴到码头，再乘船1小时',
    bestTime: '5-10月',
    ticket: '免费（部分景点收费）',
    days: '2天',
    methods: ['bus', 'self-drive'],
    rating: 4.6,
    reviews: 89
  },
  {
    id: 3,
    name: '雨崩村',
    category: 'hiking',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=yubeng%20village%20tibet%20snow%20mountain%20pristine%20nature%20hiking%20trail&image_size=square_hd',
    description: '藏在梅里雪山深处的秘境，需要徒步才能到达，是徒步爱好者的天堂。',
    location: '云南省迪庆藏族自治州德钦县',
    transport: '从香格里拉坐大巴到德钦，再换乘当地车到西当，徒步6-8小时',
    bestTime: '5-6月、9-10月',
    ticket: '55元',
    days: '3-4天',
    methods: ['bus', 'self-drive'],
    rating: 4.9,
    reviews: 234
  },
  {
    id: 4,
    name: '前童古镇',
    category: 'ancient-town',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=qiantong%20ancient%20town%20zhejiang%20ming%20qing%20architecture%20peaceful%20water%20town&image_size=square_hd',
    description: '浙江宁海的明代古镇，小桥流水人家，保存完整的明清建筑群。',
    location: '浙江省宁波市宁海县',
    transport: '从宁波坐大巴约1.5小时',
    bestTime: '3-5月、9-11月',
    ticket: '70元',
    days: '1-2天',
    methods: ['bus', 'self-drive'],
    rating: 4.5,
    reviews: 67
  },
  {
    id: 5,
    name: '东极岛',
    category: 'island',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=dongji%20island%20zhoushan%20east%20china%20sea%20cliff%20blue%20ocean%20sunrise&image_size=square_hd',
    description: '中国最东端的有人居住岛屿，《后会无期》取景地，看第一缕阳光的绝佳地。',
    location: '浙江省舟山市普陀区',
    transport: '从舟山朱家尖码头乘船2-3小时',
    bestTime: '5-10月',
    ticket: '免费（船票需购买）',
    days: '2-3天',
    methods: ['bus', 'self-drive'],
    rating: 4.7,
    reviews: 189
  },
  {
    id: 6,
    name: '虎跳峡徒步',
    category: 'hiking',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tiger%20leaping%20gorge%20yunnan%20trekking%20river%20canyon%20dramatic%20landscape&image_size=square_hd',
    description: '世界闻名的徒步路线，峡谷落差3900米，是中国最美的徒步路线之一。',
    location: '云南省香格里拉市',
    transport: '从丽江坐大巴约2小时',
    bestTime: '4-6月、9-11月',
    ticket: '65元',
    days: '2-3天',
    methods: ['bus', 'self-drive'],
    rating: 4.8,
    reviews: 312
  }
])

const toggleFilter = (filterList: string[], value: string) => {
  const index = filterList.indexOf(value)
  if (index > -1) {
    filterList.splice(index, 1)
  } else {
    filterList.push(value)
  }
}

const filteredDestinations = computed(() => {
  return destinations.value.filter(dest => {
    if (categories.value.length > 0 && !categories.value.includes(dest.category)) {
      return false
    }
    if (travelMethods.value.length > 0 && !dest.methods.some(m => travelMethods.value.includes(m))) {
      return false
    }
    return true
  })
})

const selectedDestination = ref<number | null>(null)

const showDetail = (id: number) => {
  selectedDestination.value = id
}

const closeDetail = () => {
  selectedDestination.value = null
}
</script>

<template>
  <div class="destinations-view">
    <div class="search-box">
      <input type="text" placeholder="搜索小众旅行地..." class="search-input" />
      <button class="search-btn">🔍</button>
    </div>

    <div class="filters-section">
      <div class="filter-group">
        <label class="filter-label">目的地类型</label>
        <div class="filter-options">
          <button
            v-for="cat in categoryOptions"
            :key="cat.value"
            class="filter-btn"
            :class="{ active: categories.includes(cat.value) }"
            @click="toggleFilter(categories, cat.value)"
          >
            {{ cat.label }}
          </button>
        </div>
      </div>

      <div class="filter-group">
        <label class="filter-label">出行天数</label>
        <div class="filter-options">
          <button
            v-for="day in dayOptions"
            :key="day.value"
            class="filter-btn"
            :class="{ active: travelDays.includes(day.value) }"
            @click="toggleFilter(travelDays, day.value)"
          >
            {{ day.label }}
          </button>
        </div>
      </div>

      <div class="filter-group">
        <label class="filter-label">出行方式</label>
        <div class="filter-options">
          <button
            v-for="method in methodOptions"
            :key="method.value"
            class="filter-btn"
            :class="{ active: travelMethods.includes(method.value) }"
            @click="toggleFilter(travelMethods, method.value)"
          >
            {{ method.label }}
          </button>
        </div>
      </div>
    </div>

    <div class="results-count">
      共找到 <span class="count">{{ filteredDestinations.length }}</span> 个小众旅行地
    </div>

    <div class="destinations-grid">
      <div
        v-for="dest in filteredDestinations"
        :key="dest.id"
        class="destination-card"
        @click="showDetail(dest.id)"
      >
        <div class="dest-image">
          <img :src="dest.image" :alt="dest.name" />
          <div class="dest-category">
            {{ categoryOptions.find(c => c.value === dest.category)?.label }}
          </div>
        </div>
        <div class="dest-content">
          <h3 class="dest-name">{{ dest.name }}</h3>
          <p class="dest-desc">{{ dest.description }}</p>
          <div class="dest-meta">
            <div class="meta-item">
              <span class="meta-icon">📍</span>
              <span class="meta-text">{{ dest.location }}</span>
            </div>
            <div class="meta-item">
              <span class="meta-icon">🚗</span>
              <span class="meta-text">{{ dest.transport }}</span>
            </div>
            <div class="meta-item">
              <span class="meta-icon">📅</span>
              <span class="meta-text">最佳时间：{{ dest.bestTime }}</span>
            </div>
            <div class="meta-item">
              <span class="meta-icon">🎫</span>
              <span class="meta-text">门票：{{ dest.ticket }}</span>
            </div>
          </div>
          <div class="dest-footer">
            <div class="dest-rating">
              <span class="rating-star">⭐</span>
              <span class="rating-score">{{ dest.rating }}</span>
              <span class="rating-count">({{ dest.reviews }}条评价)</span>
            </div>
            <button class="view-detail-btn">查看详情</button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="selectedDestination !== null" class="detail-modal" @click="closeDetail">
      <div class="detail-content" @click.stop>
        <button class="close-btn" @click="closeDetail">✕</button>
        <div class="detail-header">
          <h2>{{ destinations.find(d => d.id === selectedDestination)?.name }}</h2>
          <div class="detail-category">
            {{ categoryOptions.find(c => c.value === destinations.find(d => d.id === selectedDestination)?.category)?.label }}
          </div>
        </div>
        <img 
          class="detail-image" 
          :src="destinations.find(d => d.id === selectedDestination)?.image" 
          :alt="destinations.find(d => d.id === selectedDestination)?.name" 
        />
        <div class="detail-body">
          <p>{{ destinations.find(d => d.id === selectedDestination)?.description }}</p>
          
          <div class="detail-section">
            <h4>📍 位置</h4>
            <p>{{ destinations.find(d => d.id === selectedDestination)?.location }}</p>
          </div>

          <div class="detail-section">
            <h4>🚗 交通方式</h4>
            <p>{{ destinations.find(d => d.id === selectedDestination)?.transport }}</p>
          </div>

          <div class="detail-section">
            <h4>📅 最佳打卡时间</h4>
            <p>{{ destinations.find(d => d.id === selectedDestination)?.bestTime }}</p>
          </div>

          <div class="detail-section">
            <h4>🎫 门票信息</h4>
            <p>{{ destinations.find(d => d.id === selectedDestination)?.ticket }}</p>
          </div>

          <div class="detail-section">
            <h4>⭐ 用户评价</h4>
            <div class="rating-display">
              <span class="rating-score">{{ destinations.find(d => d.id === selectedDestination)?.rating }}</span>
              <span class="rating-count">共 {{ destinations.find(d => d.id === selectedDestination)?.reviews }} 条评价</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.destinations-view {
  padding: 20px;
  padding-bottom: 80px;
}

.search-box {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.search-input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s ease;
}

.search-input:focus {
  border-color: #3b82f6;
}

.search-btn {
  padding: 12px 20px;
  background: #3b82f6;
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.2s ease;
}

.search-btn:hover {
  background: #2563eb;
}

.filters-section {
  margin-bottom: 24px;
}

.filter-group {
  margin-bottom: 16px;
}

.filter-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 8px;
}

.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn {
  padding: 8px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 20px;
  background: white;
  color: #666;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}

.filter-btn.active {
  background: #3b82f6;
  border-color: #3b82f6;
  color: white;
}

.results-count {
  font-size: 14px;
  color: #666;
  margin-bottom: 16px;
}

.count {
  color: #3b82f6;
  font-weight: 600;
}

.destinations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

.destination-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.destination-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.dest-image {
  position: relative;
  height: 200px;
}

.dest-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.dest-category {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(59, 130, 246, 0.9);
  color: white;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.dest-content {
  padding: 16px;
}

.dest-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.dest-desc {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin: 0 0 12px 0;
}

.dest-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin-bottom: 16px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: #666;
}

.meta-icon {
  font-size: 14px;
}

.dest-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dest-rating {
  display: flex;
  align-items: center;
  gap: 4px;
}

.rating-star {
  color: #fbbf24;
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

.view-detail-btn {
  padding: 8px 16px;
  background: #3b82f6;
  border: none;
  border-radius: 6px;
  color: white;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.view-detail-btn:hover {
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
}

.detail-header {
  padding: 24px 24px 16px;
}

.detail-header h2 {
  font-size: 22px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.detail-category {
  display: inline-block;
  background: #3b82f6;
  color: white;
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
}

.detail-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
}

.detail-body {
  padding: 24px;
}

.detail-body > p {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 24px 0;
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

.rating-display {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rating-display .rating-score {
  font-size: 24px;
  color: #fbbf24;
}
</style>