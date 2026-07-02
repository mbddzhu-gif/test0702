﻿<template>
  <view class="container">
    <view class="header">
      <view class="avatar-section">
        <image class="avatar" src="/艺林.png" mode="aspectFill" />
        <text class="greeting">你好呀~</text>
      </view>
      <view class="logo">
        <text class="logo-text">奕林写作指导</text>
      </view>
      <text class="slogan">让写作变得简单</text>
    </view>

    <view class="input-section">
      <view class="input-wrapper">
        <text class="input-icon">📝</text>
        <input 
          v-model="topic" 
          class="topic-input" 
          placeholder="请输入您想写的主题..."
          @confirm="startAIWriting"
        />
      </view>
      <view class="tips">
        <text class="tip-text">💡 例如：我的大学生活、人工智能的未来、旅行日记</text>
      </view>
    </view>

    <view class="button-section">
      <button class="start-btn ai-btn" @click="startAIWriting">
        <text class="btn-icon">🤖</text>
        <text class="btn-text">AI聊天指导</text>
        <text class="btn-arrow">→</text>
      </button>
      <button class="start-btn step-btn" @click="startStepWriting">
        <text class="btn-icon">📋</text>
        <text class="btn-text">分步写作</text>
        <text class="btn-arrow">→</text>
      </button>
    </view>

    <view class="features">
      <view class="feature-card">
        <text class="feature-icon">🎯</text>
        <text class="feature-title">明确方向</text>
        <text class="feature-desc">帮你理清写作思路</text>
      </view>
      <view class="feature-card">
        <text class="feature-icon">💬</text>
        <text class="feature-title">智能对话</text>
        <text class="feature-desc">像聊天一样指导</text>
      </view>
      <view class="feature-card">
        <text class="feature-icon">✨</text>
        <text class="feature-title">灵感启发</text>
        <text class="feature-desc">提供写作灵感</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const topic = ref('')

const startAIWriting = () => {
  if (!topic.value.trim()) {
    uni.showToast({
      title: '请输入写作主题',
      icon: 'none'
    })
    return
  }
  uni.navigateTo({
    url: '/pages/chat/chat?topic=' + encodeURIComponent(topic.value)
  })
}

const startStepWriting = () => {
  if (!topic.value.trim()) {
    uni.showToast({
      title: '请输入写作主题',
      icon: 'none'
    })
    return
  }
  uni.navigateTo({
    url: '/pages/guide/guide?topic=' + encodeURIComponent(topic.value)
  })
}
</script>

<style lang="scss" scoped>
.container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40rpx;
  box-sizing: border-box;
}

.header {
  text-align: center;
  padding: 80rpx 0 60rpx;
}

.avatar-section {
  margin-bottom: 30rpx;
}

.avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  border: 6rpx solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 8rpx 30rpx rgba(0, 0, 0, 0.2);
}

.greeting {
  display: block;
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.9);
  margin-top: 15rpx;
}

.logo {
  margin-bottom: 15rpx;
}

.logo-text {
  font-size: 52rpx;
  font-weight: bold;
  color: #fff;
}

.slogan {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.75);
}

.input-section {
  background: #fff;
  border-radius: 24rpx;
  padding: 30rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.1);
}

.input-wrapper {
  display: flex;
  align-items: center;
  border-bottom: 2rpx solid #eee;
  padding-bottom: 20rpx;
}

.input-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
}

.topic-input {
  flex: 1;
  font-size: 32rpx;
  color: #333;
}

.tips {
  margin-top: 20rpx;
}

.tip-text {
  font-size: 24rpx;
  color: #999;
}

.button-section {
  margin-bottom: 50rpx;
}

.start-btn {
  width: 100%;
  height: 100rpx;
  border-radius: 50rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  margin-bottom: 20rpx;
}

.ai-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 10rpx 30rpx rgba(102, 126, 234, 0.4);
}

.step-btn {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  box-shadow: 0 10rpx 30rpx rgba(245, 87, 108, 0.4);
}

.btn-icon {
  font-size: 36rpx;
  margin-right: 15rpx;
}

.btn-text {
  font-size: 32rpx;
  font-weight: bold;
  color: #fff;
  margin-right: 10rpx;
}

.btn-arrow {
  font-size: 34rpx;
  color: #fff;
}

.features {
  display: flex;
  justify-content: space-between;
}

.feature-card {
  flex: 1;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 20rpx;
  padding: 30rpx 20rpx;
  text-align: center;
  margin-right: 20rpx;
}

.feature-card:last-child {
  margin-right: 0;
}

.feature-icon {
  font-size: 48rpx;
  display: block;
  margin-bottom: 15rpx;
}

.feature-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #fff;
  display: block;
  margin-bottom: 8rpx;
}

.feature-desc {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.8);
}
</style>
