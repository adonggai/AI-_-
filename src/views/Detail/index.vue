<template>
  <div class="detail-page">
    <!-- 顶部小标题 -->
    <h2 class="subtitle">{{ stageText }}</h2>

    <!-- 线性进度条 -->
    <n-progress
      type="line"
      :percentage="progress"
      :status="progressStatus"
      :show-indicator="false"
      class="progress-bar"
      :color="progressStatus === 'error' ? '#ff4d4f' : '#10a37f'"
      rail-color="#e5e7eb"
      :height="14"
      :border-radius="8"
      processing
    />

    <!-- Markdown内容显示区域 -->
    <n-card class="markdown-area">
      <div v-html="markdownHtml"></div>
      <!-- 下载.docx按钮 -->
      <div class="download-section" v-if="showDownloadBtn">
        <n-button type="primary" @click="handleDownload"
          >下载 .docx 文件</n-button
        >
        <div class="error-message" v-if="errorMessage">{{ errorMessage }}</div>
      </div>
    </n-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { NProgress, NCard, NButton } from "naive-ui";
import { marked } from "marked";
import axios from "axios";

const progress = ref(0);   // 进度条百分比
const progressStatus = ref("success");  // 进度条状态
const customStageText = ref("");    // 可编辑的进度条上提示信息，用在网络错误时提示
const markdownContent = ref("");    // 接收到的markdown内容
const showDownloadBtn = ref(false);   // 是否显示下载按钮

const isDownloading = ref(false);    // 是否正在下载文档
const errorMessage = ref("");    // 下载文档时的错误信息

// const markdownContent = `
// ## 今日科技要闻

// 1. **AI芯片突破**：新一代AI芯片发布，性能提升50%。
// 2. **量子计算进展**：国内团队实现量子纠缠新纪录。

// ### 详细解读

// - AI芯片将推动智能终端普及。
// - 量子计算有望加速药物研发。
// `;
const markdownHtml = computed(() => marked.parse(markdownContent.value));    // 网页显示的markdown内容

// WebSocket 连接和进度更新逻辑
let ws = null;
let isClosedByStage4 = false;    // 第四个阶段结束代表websocket连接完成。这里指示websocket连接是否是在第四阶段完成后关闭

function mapStageToPercent(stage) {
  // 你可以根据实际阶段调整百分比
  if (stage === 1) return 25;
  if (stage === 2) return 50;
  if (stage === 3) return 75;
  if (stage === 4) return 100;
  return 0;
}

onMounted(() => {
  ws = new WebSocket("ws://10.40.93.86:4000/task");
  ws.onmessage = (event) => {
    let data = event.data.replace(/'/g, '"');
    console.log(data);
    const msg = JSON.parse(data);
    const stage = Number(msg.stage);
    console.log(`当前阶段: ${stage}`);
    progress.value = mapStageToPercent(stage);
    progressStatus.value = "success";
    customStageText.value = "";
    if (msg.content) {
      markdownContent.value += msg.content;
    }
    if (stage === 4) {
      isClosedByStage4 = true;
      ws.close();
      showDownloadBtn.value = true;
    }
    console.log(msg.content);
  };
  ws.onerror = () => {
    if (!isClosedByStage4) {
      progress.value = 100;
      progressStatus.value = "error";
      customStageText.value = "暂无法生成TwT";
      markdownContent.value = "网络异常，请稍后重试~";
      if (ws) ws.close();
    }
  };
  ws.onclose = () => {
    ws = null;
    isClosedByStage4 = false;
  };
});

onUnmounted(() => {
  if (ws) {
    ws.close();
    ws = null;
  }
});

// 进度条上的显示文字
const stageText = computed(() => {
  if (customStageText.value) return customStageText.value;
  if (progress.value < 25) return "正在搜索中";
  if (progress.value < 50) return "阶段1已完成";
  if (progress.value < 75) return "阶段2已完成";
  if (progress.value < 100) return "阶段3已完成";
  return "全部已完成";
});

const handleFileDownload = (blobData, fileName) => {
  const blob = new Blob([blobData], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });
  const downloadUrl = window.URL.createObjectURL(blob);
  const aTag = document.createElement("a");
  aTag.href = downloadUrl;
  aTag.download = fileName;
  document.body.appendChild(aTag);
  aTag.click();
  document.body.removeChild(aTag);
  window.URL.revokeObjectURL(downloadUrl);
};

const handleDownload = async () => {
  isDownloading.value = true;
  errorMessage.value = "";
  try {
    const response = await axios({
      url: "http://10.40.93.86:4000/download", // 你的后端下载接口
      method: "GET",
      responseType: "blob",
      headers: { "Content-Type": "application/json" },
    });
    handleFileDownload(response.data, "科技日报.docx");
  } catch (error) {
    console.error("DOCX 下载失败:", error);
    errorMessage.value = error.response?.data || "文件下载失败，请稍后重试";
  } finally {
    isDownloading.value = false;
  }
};
</script>

<style scoped lang="scss">
.detail-page {
  background: #f5f6fa;
  border-radius: 16px;
  box-shadow: 0 4px 24px 0 rgba(0, 0, 0, 0.08);
  padding: 40px 0;
  // max-width: 900px;
  min-height: 100vh;
  width: 100%;
  margin: 0 auto 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  .subtitle {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 24px;
    color: #222;
    text-align: center;
  }
  .progress-bar {
    width: 100%;
    max-width: 600px;
    margin-bottom: 32px;
    margin-top: 0;
  }
  .markdown-area {
    width: 100%;
    padding: 28px 36px;
    max-width: 1000px;
    min-height: 260px;
    background: #e6f7ec;
    border: 1.5px solid #b7ebc6;
    border-radius: 12px;
    margin-top: 0;
    font-size: 1.15rem;
    color: #222;
    box-shadow: 0 0 10px 8px rgba(16, 163, 127, 0.1);
    .download-section {
      text-align: center;
      margin-top: 24px;
    }
    .error-message {
      color: red;
    }
  }
  .markdown-area :deep(h2),
  .markdown-area :deep(h3) {
    color: #10a37f;
    margin-top: 1.2em;
    margin-bottom: 0.6em;
  }
  .markdown-area :deep(p),
  .markdown-area :deep(li) {
    color: #222;
  }
}
</style>
