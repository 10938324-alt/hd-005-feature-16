<script setup>
import { TOOL_CATEGORIES, TOOL_STATUSES, TOOL_CONDITIONS, PRICING_TYPES, SHARE_COUNT_RANGES, GOOD_RATE_RANGES } from '../constants/toolOptions';

defineProps({
  modelValue: {
    type: Object,
    required: true
  },
  count: {
    type: Number,
    required: true
  }
});

const emit = defineEmits(['update:modelValue', 'clear']);
</script>

<template>
  <section class="panel filters-panel">
    <div class="section-heading inline-heading">
      <div>
        <p>筛选工具</p>
        <h2>{{ count }} 个匹配结果</h2>
      </div>
      <button class="ghost-button" type="button" @click="$emit('clear')">清空</button>
    </div>

    <div class="filters-grid">
      <label>
        类别
        <select :value="modelValue.category" @change="$emit('update:modelValue', { ...modelValue, category: $event.target.value })">
          <option value="全部">全部</option>
          <option v-for="category in TOOL_CATEGORIES" :key="category" :value="category">{{ category }}</option>
        </select>
      </label>
      <label>
        区域
        <input
          :value="modelValue.location"
          placeholder="输入小区或区域"
          @input="$emit('update:modelValue', { ...modelValue, location: $event.target.value })"
        />
      </label>
      <label>
        状态
        <select :value="modelValue.status" @change="$emit('update:modelValue', { ...modelValue, status: $event.target.value })">
          <option value="全部">全部</option>
          <option v-for="status in TOOL_STATUSES" :key="status" :value="status">{{ status }}</option>
        </select>
      </label>
      <label>
        搜索
        <input
          :value="modelValue.keyword"
          placeholder="名称、费用、联系人"
          @input="$emit('update:modelValue', { ...modelValue, keyword: $event.target.value })"
        />
      </label>
      <label>
        新旧程度
        <select :value="modelValue.condition" @change="$emit('update:modelValue', { ...modelValue, condition: $event.target.value })">
          <option value="全部">全部</option>
          <option v-for="condition in TOOL_CONDITIONS" :key="condition" :value="condition">{{ condition }}</option>
        </select>
      </label>
      <label>
        费用类型
        <select :value="modelValue.pricingType" @change="$emit('update:modelValue', { ...modelValue, pricingType: $event.target.value })">
          <option value="全部">全部</option>
          <option v-for="type in PRICING_TYPES" :key="type" :value="type">{{ type }}</option>
        </select>
      </label>
      <label>
        共享次数
        <select :value="modelValue.shareCountRange" @change="$emit('update:modelValue', { ...modelValue, shareCountRange: $event.target.value })">
          <option value="全部">全部</option>
          <option v-for="range in SHARE_COUNT_RANGES" :key="range.value" :value="range.value">{{ range.label }}</option>
        </select>
      </label>
      <label>
        发布者好评率
        <select :value="modelValue.goodRateRange" @change="$emit('update:modelValue', { ...modelValue, goodRateRange: $event.target.value })">
          <option value="全部">全部</option>
          <option v-for="range in GOOD_RATE_RANGES" :key="range.value" :value="range.value">{{ range.label }}</option>
        </select>
      </label>
    </div>
  </section>
</template>
