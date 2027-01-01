export type Locale = 'en' | 'zh';

export interface HomeContent {
  meta: { title: string; description: string };
  hero: {
    badge: string;
    titleA: string;
    titleB: string;
    sub: string;
    primaryCta: string;
    githubCta: string;
    demoCta: string;
    screenAlt: string;
    stats: { value: string; label: string }[];
  };
  skins: {
    eyebrow: string;
    heading: string;
    sub: string;
    items: { id: string; name: string; tag: string; body: string; img: string; alt: string }[];
    docsCta: string;
    guideCta: string;
    installNote: string;
  };
  features: {
    heading: string;
    sub: string;
    items: { icon: 'download' | 'grid' | 'code' | 'server' | 'database' | 'image'; title: string; body: string }[];
  };
  comparison: {
    heading: string;
    headers: string[];
    rows: string[][];
  };
  quickStart: {
    heading: string;
    steps: { num: string; title: string; body: string; code?: string }[];
    cta: string;
  };
}

export const REPO_URL = 'https://github.com/atbeta/picfast';
export const DEMO_URL = 'https://demo.picfast.dev';
export const THEMES_URL = 'https://themes.picfast.dev';

const DOWNLOAD_CODE = `mkdir picfast && cd picfast
wget https://raw.githubusercontent.com/atbeta/picfast/main/docker/docker-compose.yml
wget https://raw.githubusercontent.com/atbeta/picfast/main/docker/.env.example -O .env`;

const CONFIG_CODE = `PICFAST_DOMAIN=picfast.example.com
PICFAST_SERVER_BASE_URL=https://picfast.example.com
PICFAST_JWT_SECRET=change-me-in-production
POSTGRES_PASSWORD=change-me-too`;

const LAUNCH_CODE = 'docker compose up -d';

export const homeContent: Record<Locale, HomeContent> = {
  en: {
    meta: {
      title: 'PicFast — Self-hosted Image Hosting with Installable Skins',
      description:
        'PicFast is a self-hosted image hosting app with installable site skins, portable branding, eight storage backends, API-first OpenAPI docs, MCP for AI agents, and ShareX support.',
    },
    hero: {
      badge: 'Open source · Self-hosted · GPL-3.0',
      titleA: 'Image hosting,',
      titleB: 'on your own terms.',
      sub: 'A complete image hosting platform for uploads, storage, sharing, and automation — with a theme system that makes the public experience truly yours.',
      primaryCta: 'Get started',
      githubCta: 'GitHub',
      demoCta: 'Try the live demo',
      screenAlt: 'PicFast member gallery using the Paper & Frame default theme',
      stats: [
        { value: '8', label: 'storage backends' },
        { value: '8', label: 'curated themes' },
        { value: '1', label: 'Docker command' },
      ],
    },
    skins: {
      eyebrow: 'PicFast Themes',
      heading: 'One platform. Eight distinct points of view.',
      sub: 'Every theme is a complete page implementation with light and dark modes. Browse the collection, preview the details, and install directly from the admin console.',
      items: [
        {
          id: 'bureau',
          name: 'Bureau',
          tag: 'Business · Formal',
          body: 'Structured navigation and disciplined project views for professional delivery.',
          img: '/images/themes/bureau.jpg',
          alt: 'Bureau business theme preview',
        },
        {
          id: 'editorial',
          name: 'Editorial',
          tag: 'Magazine · Modern',
          body: 'Confident typography and modernist compositions for visual stories.',
          img: '/images/themes/editorial.jpg',
          alt: 'Editorial magazine theme preview',
        },
        {
          id: 'lumen',
          name: 'Lumen',
          tag: 'Workbench · Precise',
          body: 'An optical bench with dense metadata and efficient keyboard navigation.',
          img: '/images/themes/lumen.jpg',
          alt: 'Lumen optical workbench theme preview',
        },
        {
          id: 'mono',
          name: 'Mono',
          tag: 'Monochrome · Quiet',
          body: 'Restrained black and white for focused photographic portfolios.',
          img: '/images/themes/mono.jpg',
          alt: 'Mono photographic portfolio theme preview',
        },
        {
          id: 'muse',
          name: 'Muse',
          tag: 'Gallery · Atmospheric',
          body: 'A cinematic exhibition space with curated collections and warm detail.',
          img: '/images/themes/muse.jpg',
          alt: 'Muse gallery theme preview',
        },
        {
          id: 'pixel',
          name: 'Pixel',
          tag: 'Playful · Arcade',
          body: 'An 8-bit arcade library with pixel previews and crisp interactions.',
          img: '/images/themes/pixel.jpg',
          alt: 'Pixel arcade theme preview',
        },
        {
          id: 'pop',
          name: 'Pop',
          tag: 'Playful · Sticker wall',
          body: 'Candy colors, bold outlines, and an upbeat take on image management.',
          img: '/images/themes/pop.jpg',
          alt: 'Pop sticker wall theme preview',
        },
        {
          id: 'tint',
          name: 'Tint',
          tag: 'Adaptive · Colorful',
          body: 'Image colors become part of the interface through tinted cards and light.',
          img: '/images/themes/tint.jpg',
          alt: 'Tint adaptive color theme preview',
        },
      ],
      docsCta: 'Explore themes',
      guideCta: 'Build your own theme',
      installNote: 'Curated, versioned packages with SHA-256 verification. Remote and local ZIP installation are both supported.',
    },
    features: {
      heading: 'Everything you need, one command away',
      sub: 'Deployment, management, integrations, and storage — covered out of the box.',
      items: [
        {
          icon: 'download',
          title: 'One-Command Deploy',
          body: 'Pull the prebuilt image and deploy with a single <code>docker run</code> — no building from source required. Full Docker Compose template included, production-ready with a few lines of config.',
        },
        {
          icon: 'grid',
          title: 'Four Zones & Portable Branding',
          body: 'Public home, member library, personal settings, and admin console stay clearly separated, while settings, admin, and login keep official layouts. Customize light/dark logos, navigation links, localized home content, design tokens, skin options, and export or import portable brand presets as JSON.',
        },
        {
          icon: 'code',
          title: 'API-First, AI-Ready',
          body: 'Clean REST API with an OpenAPI spec and live documentation. The built-in MCP server enables Claude, Cursor, and other AI agents to upload, list, and manage images. Run <code>npx @picfast/mcp</code> to connect.',
        },
        {
          icon: 'server',
          title: 'Native Tool Integrations',
          body: 'One-click config for ShareX, PicGo, PicList, uPic, Dropshare, and more. Official VS Code extension on the Marketplace, plus a cross-platform CLI via npm. Multi-format output — URL, Markdown, BBCode, HTML. Works with curl, Python, JavaScript, or any HTTP client. No vendor lock-in.',
        },
        {
          icon: 'database',
          title: '8 Storage Backends',
          body: 'Local filesystem, S3-compatible (MinIO, R2), Volcengine TOS, Huawei Cloud OBS, Alibaba OSS, Tencent COS, Qiniu Kodo, and WebDAV. Shared-file concurrent upload protection and restart-safe deletion retries keep storage consistent; switching backends requires no migration.',
        },
        {
          icon: 'image',
          title: 'Image Processing & Management',
          body: 'Automatic thumbnails (or per-strategy on-demand rendering), compression, and watermarks. Atomic album batch moves, EXIF extraction, tags, visibility filtering, advanced search, manual moderation, and a maintenance dashboard with data consistency checks and job backlog monitoring.',
        },
      ],
    },
    comparison: {
      heading: 'How it compares',
      headers: ['', 'Chevereto', 'Lsky Pro', 'Picsur', 'PicFast'],
      rows: [
        ['Setup time', '~30 min', '~30 min', '~10 min', '~5 min'],
        ['Admin panel', 'Basic', 'Full', 'Basic', 'Full React dashboard'],
        ['API support', 'Basic', 'API', 'Postman', 'OpenAPI + live docs'],
        ['ShareX integration', '✅', '❌', '✅', '✅ Built-in'],
        ['AI / MCP tools', '❌', '❌', '❌', '✅ 5 tools + resources'],
        ['Storage backends', 'Limited', '9 backends', 'Local only', '8 backends'],
        ['Content moderation', '❌', '✅', '❌', '✅ Built-in'],
        ['Image processing', 'Basic', '✅ Watermark', '✅ Edit/convert', '✅ Compress + watermark'],
        ['License', 'Paid', 'GPL v3', 'AGPL v3', 'GPL v3'],
        ['Status', 'Maintained', 'Discontinued', 'Discontinued', 'Active'],
      ],
    },
    quickStart: {
      heading: 'Quick start',
      steps: [
        {
          num: '1',
          title: 'Download',
          body: 'Grab the Compose file and environment template — no need to clone the repo.',
          code: DOWNLOAD_CODE,
        },
        {
          num: '2',
          title: 'Configure',
          body: 'Edit <code>.env</code> — set your domain, database password, and JWT secret. For headless setups, add admin credentials to skip the setup wizard.',
          code: CONFIG_CODE,
        },
        {
          num: '3',
          title: 'Launch',
          body: 'One command starts PostgreSQL and PicFast. Open <code>http://localhost:18080</code> and follow the setup wizard.',
          code: LAUNCH_CODE,
        },
      ],
      cta: 'Full documentation',
    },
  },
  zh: {
    meta: {
      title: 'PicFast — 支持皮肤体系的自托管图床应用',
      description:
        'PicFast 是开源自托管图床应用，支持站点级皮肤安装、便携品牌个性化与 AI 辅助创作皮肤，内置 8 种存储后端、OpenAPI、MCP 与 ShareX 接入。',
    },
    hero: {
      badge: '开源 · 自托管 · GPL-3.0',
      titleA: '图片由你托管，',
      titleB: '界面也由你定义。',
      sub: '从上传、存储、分享到自动化，一套完整的图床平台；再通过整页级主题，把公开站点变成真正属于你的作品。',
      primaryCta: '快速开始',
      githubCta: 'GitHub',
      demoCta: '体验在线演示',
      screenAlt: '使用纸与裱框默认主题的 PicFast 成员图库',
      stats: [
        { value: '8', label: '种存储后端' },
        { value: '8', label: '套精选主题' },
        { value: '1', label: '条 Docker 命令部署' },
      ],
    },
    skins: {
      eyebrow: 'PicFast 主题站',
      heading: '同一套底座，八种截然不同的表达',
      sub: '每套主题都是完整的页面实现，支持亮色与暗色模式。在主题站查看细节，再回到管理后台一键安装。',
      items: [
        {
          id: 'bureau',
          name: 'Bureau',
          tag: '商务 · 正式',
          body: '清晰的导航与严谨的项目视图，面向专业交付与客户协作。',
          img: '/images/themes/bureau.jpg',
          alt: 'Bureau 商务主题预览',
        },
        {
          id: 'editorial',
          name: 'Editorial',
          tag: '杂志 · 现代',
          body: '自信的文字排版与现代主义构图，为视觉叙事而生。',
          img: '/images/themes/editorial.jpg',
          alt: 'Editorial 杂志主题预览',
        },
        {
          id: 'lumen',
          name: 'Lumen',
          tag: '工作台 · 精密',
          body: '观片台式布局、密集元数据与高效的键盘浏览体验。',
          img: '/images/themes/lumen.jpg',
          alt: 'Lumen 观片台主题预览',
        },
        {
          id: 'mono',
          name: 'Mono',
          tag: '黑白 · 克制',
          body: '安静的黑白表达，让摄影作品集回归画面本身。',
          img: '/images/themes/mono.jpg',
          alt: 'Mono 摄影作品集主题预览',
        },
        {
          id: 'muse',
          name: 'Muse',
          tag: '展廊 · 氛围',
          body: '具有电影感的展览空间，以专题策展和温暖细节呈现作品。',
          img: '/images/themes/muse.jpg',
          alt: 'Muse 展廊主题预览',
        },
        {
          id: 'pixel',
          name: 'Pixel',
          tag: '趣味 · 街机',
          body: '8-bit 街机图库，像素化预览与清脆利落的交互反馈。',
          img: '/images/themes/pixel.jpg',
          alt: 'Pixel 街机主题预览',
        },
        {
          id: 'pop',
          name: 'Pop',
          tag: '趣味 · 贴纸墙',
          body: '糖果色、粗描边与贴纸卡片，让图片管理轻松活泼。',
          img: '/images/themes/pop.jpg',
          alt: 'Pop 贴纸墙主题预览',
        },
        {
          id: 'tint',
          name: 'Tint',
          tag: '自适应 · 色彩',
          body: '从图片提取色彩，让卡片边框与环境光成为作品的一部分。',
          img: '/images/themes/tint.jpg',
          alt: 'Tint 自适应色彩主题预览',
        },
      ],
      docsCta: '探索全部主题',
      guideCta: '制作自己的主题',
      installNote: '精选包均带版本与 SHA-256 校验，支持从主题站远程安装，也支持上传本地 ZIP。',
    },
    features: {
      heading: '功能完备，部署极简',
      sub: '部署、管理、集成与存储，开箱即用。',
      items: [
        {
          icon: 'download',
          title: '一键 Docker 部署',
          body: '拉取预构建镜像，一条 <code>docker run</code> 命令即可完成部署，无需从源码构建。同时提供完整的 Docker Compose 模板，几行配置即可部署生产级实例。',
        },
        {
          icon: 'grid',
          title: '四区界面与便携品牌个性化',
          body: '公开首页、成员图库、个人设置与管理后台清晰分区，设置、后台与登录认证页始终保持官方布局。支持独立亮暗 Logo、结构化导航与页脚、多语言首页内容、全局设计令牌与皮肤专属选项，并可导出/导入 JSON 品牌预设。',
        },
        {
          icon: 'code',
          title: 'API 优先，AI 就绪',
          body: '完整的 REST API 与 OpenAPI 规范文档，支持在线调试。内置 MCP 服务器，Claude、Cursor 等 AI 助手可通过标准协议完成图片上传、查询与管理。执行 <code>npx @picfast/mcp</code> 即可接入。',
        },
        {
          icon: 'server',
          title: '原生工具集成',
          body: '内置 ShareX、PicGo、PicList、uPic、Dropshare 等工具的一键配置支持。官方 VS Code 插件（已上架 Marketplace），以及通过 npm 安装的跨平台 CLI。多格式链接输出（URL、Markdown、BBCode、HTML）。兼容任意 HTTP 客户端，无供应商锁定风险。',
        },
        {
          icon: 'database',
          title: '8 种存储后端',
          body: '支持本地文件系统、S3 兼容协议（MinIO、R2）、火山引擎 TOS、华为云 OBS、阿里云 OSS、腾讯云 COS、七牛云 Kodo 及 WebDAV。具备共享文件并发上传保护与重启后自动重试删除回收机制，切换后端无需迁移已有数据。',
        },
        {
          icon: 'image',
          title: '图片处理与运维管理',
          body: '自动生成缩略图（或按策略改为实时渲染），支持压缩与水印。支持相册原子批量移动、EXIF 提取、标签与可见性筛选、高级搜索与人工审核，并在维护中心提供数据一致性检查与后台任务积压监控。',
        },
      ],
    },
    comparison: {
      heading: '与同类方案对比',
      headers: ['', 'Chevereto', 'Lsky Pro', 'Picsur', 'PicFast'],
      rows: [
        ['部署时间', '约 30 分钟', '约 30 分钟', '约 10 分钟', '约 5 分钟'],
        ['管理面板', '基础', '完整', '基础', '完整 React 后台'],
        ['API 支持', '基础', 'API', 'Postman', 'OpenAPI + 在线文档'],
        ['ShareX 集成', '✅', '❌', '✅', '✅ 内置'],
        ['AI / MCP 工具', '❌', '❌', '❌', '✅ 5 工具 + 资源'],
        ['存储后端', '有限', '9 种后端', '仅本地', '8 种后端'],
        ['内容审核', '❌', '✅', '❌', '✅ 内置'],
        ['图片处理', '基础', '✅ 水印', '✅ 编辑/转换', '✅ 压缩 + 水印'],
        ['协议', '付费', 'GPL v3', 'AGPL v3', 'GPL v3'],
        ['维护状态', '维护中', '已停更', '已停更', '活跃开发'],
      ],
    },
    quickStart: {
      heading: '快速开始',
      steps: [
        {
          num: '1',
          title: '下载编排文件',
          body: '获取 Compose 文件和环境变量模板，无需克隆整个仓库。',
          code: DOWNLOAD_CODE,
        },
        {
          num: '2',
          title: '编辑配置',
          body: '编辑 <code>.env</code> — 设置域名、数据库密码和 JWT 密钥。无头部署可添加管理员凭据跳过向导。',
          code: CONFIG_CODE,
        },
        {
          num: '3',
          title: '启动服务',
          body: '一行命令同时启动 PostgreSQL 和 PicFast。打开 <code>http://localhost:18080</code> 完成初始化向导。',
          code: LAUNCH_CODE,
        },
      ],
      cta: '浏览完整文档',
    },
  },
};
