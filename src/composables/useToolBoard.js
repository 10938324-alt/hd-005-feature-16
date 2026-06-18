import { computed, ref, watch, onMounted } from 'vue';
import { loadTools, resetTools, saveTools } from '../services/storageService';
import { averageRating, favorableRate, leaderboardScore } from '../utils/ratings';
import { SHARE_COUNT_RANGES, GOOD_RATE_RANGES } from '../constants/toolOptions';

const defaultFilters = {
  category: '全部',
  location: '',
  status: '全部',
  keyword: '',
  condition: '全部',
  pricingType: '全部',
  shareCountRange: '全部',
  goodRateRange: '全部'
};

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function byNewest(first, second) {
  return new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime();
}

function parsePricingType(pricing) {
  if (!pricing) return '';
  const pricingLower = pricing.toLowerCase();
  if (pricingLower.includes('免费')) return '免费';
  if (pricingLower.includes('押金')) return '押金';
  if (pricingLower.includes('日租') || /\d+元\s*\/?\s*天/.test(pricingLower)) return '日租';
  return '';
}

function getShareCountRangeValue(rangeValue) {
  const range = SHARE_COUNT_RANGES.find((r) => r.value === rangeValue);
  return range || null;
}

function getGoodRateRangeValue(rangeValue) {
  const range = GOOD_RATE_RANGES.find((r) => r.value === rangeValue);
  return range || null;
}

function filtersToQueryParams(filters) {
  const params = {};
  Object.keys(filters).forEach((key) => {
    const value = filters[key];
    if (value !== defaultFilters[key] && value !== '') {
      params[key] = encodeURIComponent(value);
    }
  });
  return params;
}

function queryParamsToFilters(searchParams) {
  const filters = { ...defaultFilters };
  Object.keys(defaultFilters).forEach((key) => {
    const value = searchParams.get(key);
    if (value !== null) {
      filters[key] = decodeURIComponent(value);
    }
  });
  return filters;
}

export function useToolBoard() {
  const tools = ref(loadTools());
  const filters = ref({ ...defaultFilters });
  const selectedToolId = ref(tools.value[0]?.id ?? '');

  onMounted(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const parsedFilters = queryParamsToFilters(urlParams);
    filters.value = parsedFilters;
  });

  watch(
    filters,
    (newFilters) => {
      const params = filtersToQueryParams(newFilters);
      const searchParams = new URLSearchParams(params);
      const queryString = searchParams.toString();
      const newUrl = queryString
        ? `${window.location.pathname}?${queryString}`
        : window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    },
    { deep: true }
  );

  watch(
    tools,
    (value) => {
      saveTools(value);
      if (value.length && !value.some((tool) => tool.id === selectedToolId.value)) {
        selectedToolId.value = value[0].id;
      }
    },
    { deep: true }
  );

  const filteredTools = computed(() => {
    const keyword = filters.value.keyword.trim().toLowerCase();
    const location = filters.value.location.trim().toLowerCase();
    const shareCountRange = getShareCountRangeValue(filters.value.shareCountRange);
    const goodRateRange = getGoodRateRangeValue(filters.value.goodRateRange);

    return tools.value
      .filter((tool) => filters.value.category === '全部' || tool.category === filters.value.category)
      .filter((tool) => filters.value.status === '全部' || tool.status === filters.value.status)
      .filter((tool) => filters.value.condition === '全部' || tool.condition === filters.value.condition)
      .filter((tool) => filters.value.pricingType === '全部' || parsePricingType(tool.pricing) === filters.value.pricingType)
      .filter((tool) => !shareCountRange || (tool.shareCount >= shareCountRange.min && tool.shareCount <= shareCountRange.max))
      .filter((tool) => {
        if (!goodRateRange) return true;
        const rate = favorableRate(tool.ownerReviews);
        return rate >= goodRateRange.min && rate <= goodRateRange.max;
      })
      .filter((tool) => !location || tool.location.toLowerCase().includes(location))
      .filter((tool) => {
        if (!keyword) return true;
        return [tool.name, tool.category, tool.location, tool.pricing, tool.availability, tool.ownerName]
          .join(' ')
          .toLowerCase()
          .includes(keyword);
      })
      .sort(byNewest);
  });

  const selectedTool = computed(() => {
    return filteredTools.value.find((tool) => tool.id === selectedToolId.value) ?? filteredTools.value[0] ?? null;
  });

  const stats = computed(() => ({
    total: tools.value.length,
    available: tools.value.filter((tool) => tool.status === '可借用').length,
    shared: tools.value.reduce((total, tool) => total + Number(tool.shareCount || 0), 0),
    average: averageRating(tools.value.flatMap((tool) => tool.ownerReviews))
  }));

  const leaderboard = computed(() => {
    return [...tools.value]
      .map((tool) => ({
        ownerName: tool.ownerName,
        toolName: tool.name,
        shareCount: tool.shareCount,
        goodRate: favorableRate(tool.ownerReviews),
        averageRating: averageRating(tool.ownerReviews),
        score: leaderboardScore(tool)
      }))
      .sort((first, second) => second.score - first.score)
      .slice(0, 8);
  });

  function addTool(payload) {
    const tool = {
      ...payload,
      id: createId('tool'),
      shareCount: 0,
      borrowerReviews: [],
      ownerReviews: [],
      createdAt: new Date().toISOString()
    };
    tools.value = [tool, ...tools.value];
    selectedToolId.value = tool.id;
  }

  function updateStatus(toolId, status) {
    const tool = tools.value.find((item) => item.id === toolId);
    if (tool) tool.status = status;
  }

  function addReview(toolId, target, review) {
    const tool = tools.value.find((item) => item.id === toolId);
    if (!tool) return;

    const listKey = target === 'borrower' ? 'borrowerReviews' : 'ownerReviews';
    tool[listKey].unshift({
      id: createId('review'),
      rating: Number(review.rating),
      text: review.text.trim(),
      reviewer: review.reviewer.trim() || '社区居民',
      createdAt: new Date().toISOString().slice(0, 10)
    });

    if (target === 'owner') {
      tool.shareCount += 1;
    }
  }

  function clearFilters() {
    filters.value = { ...defaultFilters };
  }

  function restoreDemoData() {
    tools.value = resetTools();
    selectedToolId.value = tools.value[0]?.id ?? '';
    clearFilters();
  }

  return {
    tools,
    filters,
    selectedToolId,
    filteredTools,
    selectedTool,
    stats,
    leaderboard,
    addTool,
    updateStatus,
    addReview,
    clearFilters,
    restoreDemoData
  };
}
