# science_daily

本项目为科技日报助手的前端项目。

本项目使用Vue3+Vue-router前端框架构建。

在目录/src/views中，包含本项目的两个页面，分别是Detail和Hello页面。这两个页面均为一级页面，在/src/App.vue中用<RouterView />标签挂载。

## 页面及功能介绍

### Hello页面

本页面为打开项目默认进入的页面，模仿目前AI问答模型经典的简约式界面，仅由一个标题和一个按钮构成。

### Detail页面

本页面为展示AI搜索进度和展示AI生成科技日报的结果的主要页面。

页面分为三个部分，分别是顶部小标题、线性进度条，以及Markdown内容显示区域三个部分。

其中，线性进度条的作用是展示目前AI生成日报的功能进行到了哪一步。后端涉及4个主要步骤，每完成一个步骤，都会向前端发送一个数字标识，前端据此更新进度条。进度条的组件使用naive-ui组件库中的组件实例。

Markdown内容显示区负责流式的将后端生成的内容展示到前端，所以后端暴露了一个websocket端口，url为/task。该端口通过页面生命周期的onMounted钩子函数进行调用。

在展示完毕AI生成的数据后，会显示一个下载.docx文档的按钮。该按钮的功能是点击后会下载一个.docx文档，文档的内容就是AI生成的今日科技日报。具体实现方式是在按钮的click点击事件中绑定一个handleDownload事件，该事件调用后端的接口，接口url为/download，接口协议格式为http，访问方式为get。前端通过该接口发送请求后，后端会将.docx格式的数据发送给前端，前端经过格式校验后，通过handleFileDownload方法生成可下载的.docx文档的伪元素，并自动执行点击事件后下载。

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Compile and Minify for Production

```sh
pnpm build
```
