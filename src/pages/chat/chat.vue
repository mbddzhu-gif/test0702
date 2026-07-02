<template>
  <view class="container">
    <view class="chat-header">
      <view class="back-btn" @click="goBack">
        <text class="back-icon">←</text>
      </view>
      <view class="header-title">
        <image class="header-avatar" src="/艺林.png" mode="aspectFill" />
        <text class="title-text">奕林写作指导</text>
      </view>
      <view class="header-placeholder"></view>
    </view>

    <scroll-view 
      class="chat-content" 
      scroll-y 
      :scroll-into-view="scrollToId"
      scroll-with-animation
    >
      <view 
        v-for="(msg, index) in messages" 
        :key="index" 
        :id="'msg-' + index"
        class="message-item"
        :class="{ 'user-message': msg.role === 'user', 'ai-message': msg.role === 'assistant' }"
      >
        <image v-if="msg.role === 'assistant'" class="msg-avatar" src="/艺林.png" mode="aspectFill" />
        <view class="msg-content">
          <view class="msg-bubble">
            <text class="msg-text">{{ msg.content }}</text>
          </view>
          <text class="msg-time">{{ msg.time }}</text>
        </view>
        <image v-if="msg.role === 'user'" class="msg-avatar" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23667eea'%3E%3Ccircle cx='12' cy='8' r='4'/%3E%3Cpath d='M12 14c-4 0-8 2-8 4v2h16v-2c0-2-4-4-8-4z'/%3E%3C/svg%3E" mode="aspectFill" />
      </view>

      <view v-if="isLoading" class="loading-item">
        <view class="loading-dots">
          <view class="dot"></view>
          <view class="dot"></view>
          <view class="dot"></view>
        </view>
        <text class="loading-text">奕林正在思考...</text>
      </view>
    </scroll-view>

    <view class="input-area">
      <input 
        v-model="inputText" 
        class="chat-input" 
        placeholder="输入您的问题或想法..."
        @confirm="sendMessage"
      />
      <button class="send-btn" :class="{ 'disabled': !inputText.trim() || isLoading }" @click="sendMessage">
        <text class="send-icon">→</text>
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { continueWritingConversation, type ChatMessage } from '@/utils/deepseek'

interface Message extends ChatMessage {
  time: string
}

const topic = ref('')
const inputText = ref('')
const isLoading = ref(false)
const messages = ref<Message[]>([])
const scrollToId = ref('')

const getCurrentTime = () => {
  const now = new Date()
  const hours = now.getHours().toString().padStart(2, '0')
  const minutes = now.getMinutes().toString().padStart(2, '0')
  return hours + ':' + minutes
}

const scrollToBottom = () => {
  nextTick(() => {
    scrollToId.value = 'msg-' + (messages.value.length - 1)
  })
}

const sendMessage = async () => {
  if (!inputText.value.trim() || isLoading.value) return

  const userMsg: Message = {
    role: 'user',
    content: inputText.value,
    time: getCurrentTime()
  }
  messages.value.push(userMsg)
  inputText.value = ''
  scrollToBottom()

  isLoading.value = true

  try {
    const history = messages.value.slice(0, -1).map(m => ({ role: m.role, content: m.content }))
    const response = await continueWritingConversation(userMsg.content, history)
    
    const aiMsg: Message = {
      role: 'assistant',
      content: response,
      time: getCurrentTime()
    }
    messages.value.push(aiMsg)
  } catch (error) {
    uni.showToast({
      title: '网络异常，请稍后重试',
      icon: 'none'
    })
  } finally {
    isLoading.value = false
    scrollToBottom()
  }
}

const goBack = () => {
  uni.navigateBack()
}

const getWelcomeMessage = () => {
  if (topic.value) {
    return '你好！我是奕林，你的写作指导老师。\n\n你的写作主题是「' + topic.value + '」，我来帮你一起完成它！\n\n你可以告诉我：\n- 你想表达什么观点\n- 需要什么类型的帮助\n- 或者直接开始写作'
  } else {
    return '欢迎来到奕林写作指导！\n\n请告诉我你的写作主题，或者直接描述你想写的内容，我来帮你一起完成它！'
  }
}

onLoad((options: any) => {
  if (options?.topic) {
    topic.value = decodeURIComponent(options.topic)
  }
})

onMounted(() => {
  const welcomeMsg: Message = {
    role: 'assistant',
    content: getWelcomeMessage(),
    time: getCurrentTime()
  }
  messages.value.push(welcomeMsg)
})
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.chat-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20rpx 30rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.back-btn {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.back-icon {
  font-size: 40rpx;
  color: #fff;
}

.header-title {
  display: flex;
  align-items: center;
}

.header-avatar {
  width: 50rpx;
  height: 50rpx;
  border-radius: 50%;
  margin-right: 15rpx;
}

.title-text {
  font-size: 32rpx;
  font-weight: bold;
  color: #fff;
}

.header-placeholder {
  width: 60rpx;
}

.chat-content {
  flex: 1;
  padding: 30rpx;
  overflow-y: auto;
}

.message-item {
  display: flex;
  margin-bottom: 30rpx;
}

.ai-message {
  flex-direction: row;
}

.user-message {
  flex-direction: row-reverse;
}

.msg-avatar {
  width: 70rpx;
  height: 70rpx;
  border-radius: 50%;
  flex-shrink: 0;
}

.msg-content {
  max-width: 75%;
  margin: 0 20rpx;
}

.msg-bubble {
  padding: 20rpx 25rpx;
  border-radius: 24rpx;
}

.ai-message .msg-bubble {
  background: #fff;
  border-radius: 24rpx 24rpx 24rpx 8rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.user-message .msg-bubble {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 24rpx 24rpx 8rpx 24rpx;
}

.msg-text {
  font-size: 28rpx;
  line-height: 1.6;
  white-space: pre-wrap;
}

.ai-message .msg-text {
  color: #333;
}

.user-message .msg-text {
  color: #fff;
}

.msg-time {
  font-size: 22rpx;
  color: #999;
  margin-top: 10rpx;
  display: block;
}

.ai-message .msg-time {
  text-align: left;
}

.user-message .msg-time {
  text-align: right;
}

.loading-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-bottom: 30rpx;
}

.loading-dots {
  display: flex;
  align-items: center;
  background: #fff;
  padding: 25rpx 30rpx;
  border-radius: 24rpx 24rpx 24rpx 8rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.dot {
  width: 12rpx;
  height: 12rpx;
  background: #667eea;
  border-radius: 50%;
  margin-right: 10rpx;
  animation: dotPulse 1.4s infinite ease-in-out;
}

.dot:nth-child(1) { animation-delay: 0s; }
.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; margin-right: 0; }

@keyframes dotPulse {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.5; }
  40% { transform: scale(1); opacity: 1; }
}

.loading-text {
  font-size: 22rpx;
  color: #999;
  margin-top: 10rpx;
}

.input-area {
  background: #fff;
  padding: 20rpx 30rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}

.chat-input {
  flex: 1;
  height: 72rpx;
  background: #f5f5f5;
  border-radius: 36rpx;
  padding: 0 30rpx;
  font-size: 28rpx;
}

.send-btn {
  width: 72rpx;
  height: 72rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 20rpx;
  border: none;
}

.send-btn.disabled {
  opacity: 0.5;
}

.send-icon {
  font-size: 32rpx;
  color: #fff;
}
</style>
