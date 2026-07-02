﻿﻿﻿<template>
  <view class="container">
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
    </view>

    <view class="step-header">
      <view class="step-info">
        <text class="step-number">{{ currentStep + 1 }}</text>
        <text class="step-total">/{{ steps.length }}</text>
      </view>
      <text class="topic-title">{{ topic }}</text>
    </view>

    <view class="step-content">
      <view class="step-card">
        <text class="step-icon">{{ steps[currentStep].icon }}</text>
        <text class="step-title">{{ steps[currentStep].title }}</text>
        <text class="step-description">{{ steps[currentStep].description }}</text>
        
        <view class="step-tips">
          <view class="tip-item" v-for="(tip, index) in steps[currentStep].tips" :key="index">
            <text class="tip-number">{{ index + 1 }}</text>
            <text class="tip-text">{{ tip }}</text>
          </view>
        </view>

        <view class="input-area">
          <textarea 
            v-model="stepAnswers[currentStep]" 
            class="answer-input"
            :placeholder="steps[currentStep].placeholder"
            :maxlength="-1"
          ></textarea>
        </view>
      </view>
    </view>

    <view class="button-bar">
      <button 
        v-if="currentStep > 0" 
        class="nav-btn prev-btn" 
        @click="prevStep"
      >
        <text>← 上一步</text>
      </button>
      <button 
        class="nav-btn next-btn" 
        :class="{ 'finish-btn': currentStep === steps.length - 1 }"
        @click="nextStep"
      >
        <text>{{ currentStep === steps.length - 1 ? '完成' : '下一步 →' }}</text>
      </button>
    </view>

    <view v-if="showResult" class="result-modal">
      <view class="result-content">
        <text class="result-icon">🎉</text>
        <text class="result-title">写作完成！</text>
        <text class="result-subtitle">以下是您的完整文章：</text>
        <view class="result-text">
          <text>{{ generateResult() }}</text>
        </view>
        <button class="result-btn" @click="resetAndBack">
          <text>开始新的写作</text>
        </button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'

const topic = ref('')
const currentStep = ref(0)
const showResult = ref(false)

const steps = [
  {
    icon: '🎯',
    title: '明确主题',
    description: '首先，让我们明确您写作的核心主题和目的。思考一下您想通过这篇文章表达什么。',
    tips: [
      '确定文章的核心观点',
      '明确目标读者群体',
      '思考您希望读者读完后有什么收获'
    ],
    placeholder: '请描述您写作的核心目的和想要表达的观点...'
  },
  {
    icon: '📋',
    title: '收集素材',
    description: '现在，让我们为文章收集相关的素材和信息。这将帮助您丰富内容。',
    tips: [
      '收集与主题相关的事实和数据',
      '回忆个人经历或案例',
      '查找相关的引用或名言'
    ],
    placeholder: '请写下您收集到的素材、案例或数据...'
  },
  {
    icon: '🏗️',
    title: '构建大纲',
    description: '接下来，让我们为文章构建一个清晰的结构大纲。',
    tips: [
      '确定文章的开头、正文和结尾',
      '规划每个段落的主要内容',
      '确保逻辑连贯，层次分明'
    ],
    placeholder: '请写下您的文章大纲，例如：\n1. 引言\n2. 主体部分\n3. 结论...'
  },
  {
    icon: '✍️',
    title: '撰写初稿',
    description: '现在是时候开始撰写初稿了。按照大纲，将您的想法转化为文字。',
    tips: [
      '不要追求完美，先完成初稿',
      '保持段落简短，易于阅读',
      '使用具体的例子和细节'
    ],
    placeholder: '开始撰写您的文章初稿...'
  },
  {
    icon: '✨',
    title: '修改润色',
    description: '最后，让我们对文章进行修改和润色，使其更加完美。',
    tips: [
      '检查语法和拼写错误',
      '优化句子结构和用词',
      '确保文章流畅自然',
      '添加适当的过渡句'
    ],
    placeholder: '请写下您对文章的修改意见或最终润色后的内容...'
  }
]

const stepAnswers = ref<string[]>(new Array(steps.length).fill(''))

const progressPercent = computed(() => {
  return ((currentStep.value + 1) / steps.length) * 100
})

onLoad((options: any) => {
  if (options?.topic) {
    topic.value = decodeURIComponent(options.topic)
  }
})

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const nextStep = () => {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
  } else {
    showResult.value = true
  }
}

const generateResult = () => {
  let result = ''
  result += '# ' + topic.value + '\n\n'
  result += '## 一、写作目的\n' + (stepAnswers.value[0] || '未填写') + '\n\n'
  result += '## 二、收集的素材\n' + (stepAnswers.value[1] || '未填写') + '\n\n'
  result += '## 三、文章大纲\n' + (stepAnswers.value[2] || '未填写') + '\n\n'
  result += '## 四、文章正文\n' + (stepAnswers.value[3] || '未填写') + '\n\n'
  result += '## 五、修改润色\n' + (stepAnswers.value[4] || '未填写')
  return result
}

const resetAndBack = () => {
  currentStep.value = 0
  stepAnswers.value = new Array(steps.length).fill('')
  showResult.value = false
  uni.navigateBack()
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
}

.progress-bar {
  height: 8rpx;
  background: #eee;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transition: width 0.3s ease;
}

.step-header {
  background: #fff;
  padding: 30rpx 40rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1rpx solid #eee;
}

.step-info {
  display: flex;
  align-items: baseline;
}

.step-number {
  font-size: 48rpx;
  font-weight: bold;
  color: #667eea;
}

.step-total {
  font-size: 28rpx;
  color: #999;
}

.topic-title {
  font-size: 30rpx;
  color: #333;
  font-weight: bold;
}

.step-content {
  padding: 30rpx 40rpx;
}

.step-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
}

.step-icon {
  font-size: 60rpx;
  display: block;
  margin-bottom: 20rpx;
}

.step-title {
  font-size: 36rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 15rpx;
}

.step-description {
  font-size: 28rpx;
  color: #666;
  line-height: 1.8;
  display: block;
  margin-bottom: 30rpx;
}

.step-tips {
  background: #f8f9fa;
  border-radius: 12rpx;
  padding: 20rpx;
  margin-bottom: 30rpx;
}

.tip-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 15rpx;
}

.tip-item:last-child {
  margin-bottom: 0;
}

.tip-number {
  width: 36rpx;
  height: 36rpx;
  background: #667eea;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22rpx;
  margin-right: 15rpx;
  flex-shrink: 0;
}

.tip-text {
  font-size: 26rpx;
  color: #555;
  line-height: 1.6;
}

.input-area {
  margin-top: 20rpx;
}

.answer-input {
  width: 100%;
  height: 300rpx;
  background: #f8f9fa;
  border-radius: 12rpx;
  padding: 20rpx;
  font-size: 28rpx;
  color: #333;
  box-sizing: border-box;
}

.button-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  padding: 20rpx 40rpx;
  display: flex;
  justify-content: space-between;
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}

.nav-btn {
  width: 280rpx;
  height: 88rpx;
  border-radius: 44rpx;
  border: none;
  font-size: 30rpx;
}

.prev-btn {
  background: #f5f5f5;
  color: #666;
}

.next-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
}

.finish-btn {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.result-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.result-content {
  width: 90%;
  max-height: 80vh;
  background: #fff;
  border-radius: 24rpx;
  padding: 40rpx;
  overflow-y: auto;
}

.result-icon {
  font-size: 80rpx;
  display: block;
  text-align: center;
  margin-bottom: 20rpx;
}

.result-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
  display: block;
  text-align: center;
  margin-bottom: 10rpx;
}

.result-subtitle {
  font-size: 28rpx;
  color: #999;
  display: block;
  text-align: center;
  margin-bottom: 30rpx;
}

.result-text {
  background: #f8f9fa;
  border-radius: 12rpx;
  padding: 30rpx;
  font-size: 28rpx;
  color: #333;
  line-height: 1.8;
  white-space: pre-wrap;
  margin-bottom: 30rpx;
}

.result-btn {
  width: 100%;
  height: 96rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 48rpx;
  border: none;
  color: #fff;
  font-size: 32rpx;
  font-weight: bold;
}
</style>
