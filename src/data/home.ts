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
    terminalTitle: string;
    terminalCode: string;
    copyLabel: string;
    copiedLabel: string;
  };
  skins: {
    eyebrow: string;
    heading: string;
    sub: string;
    tabsLabel: string;
    items: { id: string; name: string; tag: string; body: string; img: string; alt: string }[];
    docsCta: string;
    guideCta: string;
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
export const SKIN_GUIDE_URL = 'https://github.com/atbeta/picfast/blob/main/docs/skins.md';

const TERMINAL_CODE = `$ docker network create picfast-net
$ docker run -d --name picfast-db --network picfast-net \\
    -e POSTGRES_PASSWORD=devonly \\
    -v picfast-pgdata:/var/lib/postgresql/data \\
    postgres:16-alpine
$ docker run -d --name picfast --network picfast-net -p 18080:8080 \\
    -e PICFAST_DATABASE_URL='postgres://postgres:devonly@picfast-db:5432/postgres?sslmode=disable' \\
    -e PICFAST_JWT_SECRET='change-me-in-production' \\
    -e PICFAST_SERVER_BASE_URL='http://localhost:18080' \\
    -v picfast-uploads:/app/data/uploads \\
    -v picfast-thumbnails:/app/data/thumbnails \\
    xbeta/picfast:latest`;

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
        'PicFast is a self-hosted image hosting app with installable site skins, six storage backends, API-first OpenAPI docs, MCP for AI agents, and ShareX support.',
    },
    hero: {
      badge: 'Open Source · GNU GPL v3 · Skins & AI-ready',
      titleA: 'Self-hosted image hosting,',
      titleB: 'with its own point of view.',
      sub: 'Upload by drag, paste, or API. ShareX, MCP for AI agents, and six storage backends work out of the box — and site skins let the whole public face look like yours.',
      primaryCta: 'Get Started',
      githubCta: 'View on GitHub',
      demoCta: 'Live Demo',
      terminalTitle: 'terminal',
      terminalCode: TERMINAL_CODE,
      copyLabel: 'Copy commands',
      copiedLabel: 'Copied',
    },
    skins: {
      eyebrow: 'Skins & Appearance',
      heading: 'Five ways your library can look. One platform underneath.',
      sub: 'A skin in PicFast is a full page implementation, not just a CSS palette. Switch between these real screenshots — all taken from the current interface.',
      tabsLabel: 'Preview a skin',
      items: [
        {
          id: 'default',
          name: 'Paper & Frame',
          tag: 'Built-in default · Warm paper',
          body: 'Warm paper tones and framed cards. Framed, compact, or list views, public/private filters, tag management in the detail drawer, and batch link copy.',
          img: '/images/skins/default-en.jpg',
          alt: 'Paper & Frame default skin — member library',
        },
        {
          id: 'pop',
          name: 'Pop',
          tag: 'Official package · Sticker pop',
          body: 'Candy pastels, bold ink outlines, and sticker cards. A playful take on uploads, library browsing, albums, and tags.',
          img: '/images/skins/pop-en.jpg',
          alt: 'Pop official skin — sticker gallery',
        },
        {
          id: 'muse',
          name: 'Muse',
          tag: 'Official package · Night museum',
          body: 'Obsidian velvet, champagne-gold rules, and serif plates. Opens in dark exhibition mode by default; light gallery is one click away.',
          img: '/images/skins/muse-en.jpg',
          alt: 'Muse official skin — dark museum gallery',
        },
        {
          id: 'lumen',
          name: 'Lumen',
          tag: 'Official package · Optical bench',
          body: 'Instrument grid, monospace dimensions, keyboard shortcuts, and three density views built for fast, high-volume browsing.',
          img: '/images/skins/lumen-en.jpg',
          alt: 'Lumen official skin — light table workbench',
        },
        {
          id: 'tint',
          name: 'Tint',
          tag: 'Official package · Stained glass',
          body: 'Extracts dominant colors from your photos to tint card borders and ambient room color, across all six skin routes.',
          img: '/images/skins/tint-en.jpg',
          alt: 'Tint official skin — color-tinted glass wall',
        },
      ],
      docsCta: 'Skins & installation guide',
      guideCta: 'Build your own skin (docs)',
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
          title: 'Clear Separation of Spaces',
          body: 'Public home, member library, personal settings, and admin console are four separate areas. Settings, admin, and login pages stay on official layouts so they always remain recognizable.',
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
          title: '6 Storage Backends',
          body: 'Local filesystem, S3-compatible (MinIO, R2), Alibaba OSS, Tencent COS, Qiniu Kodo, and WebDAV. Switch backends anytime — existing images stay where they are.',
        },
        {
          icon: 'image',
          title: 'Image Processing & Management',
          body: 'Automatic thumbnails (or per-strategy on-demand rendering), compression, and watermarks. EXIF extraction, tag-based organization, visibility filtering, and advanced search. Manual admin moderation with a pre-built interface.',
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
        ['Storage backends', 'Limited', '9 backends', 'Local only', '6 backends'],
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
        'PicFast 是开源自托管图床应用，支持站点级皮肤安装与 AI 辅助创作皮肤，内置 6 种存储后端、OpenAPI、MCP 与 ShareX 接入。',
    },
    hero: {
      badge: '开源 · GNU GPL v3 · 支持皮肤与 AI 创作',
      titleA: '自托管图床，',
      titleB: '也该有自己的样子。',
      sub: '拖拽、粘贴或 API 上传，原生支持 ShareX、MCP（AI Agent）与 6 种存储后端；整页级皮肤让站点门面按你的想法呈现。',
      primaryCta: '快速开始',
      githubCta: 'GitHub',
      demoCta: '在线演示',
      terminalTitle: 'terminal',
      terminalCode: TERMINAL_CODE,
      copyLabel: '复制命令',
      copiedLabel: '已复制',
    },
    skins: {
      eyebrow: '皮肤与外观',
      heading: '五种截然不同的门面，同一套稳定底座',
      sub: 'PicFast 的皮肤是完整的页面实现，而不只是换一组颜色变量。下面全部是真实界面截图，点击标签即可切换预览。',
      tabsLabel: '切换皮肤预览',
      items: [
        {
          id: 'default',
          name: 'Paper & Frame · 纸与裱框',
          tag: '内置默认 · 暖纸日常',
          body: '暖纸色底与裱框卡片。支持装裱网格、紧凑缩略、列表三档视图，公开/私有筛选，详情抽屉标签管理，批量复制链接。',
          img: '/images/skins/default-zh.jpg',
          alt: '默认皮肤纸与裱框 — 成员图库',
        },
        {
          id: 'pop',
          name: 'Pop · 气泡',
          tag: '官方皮肤包 · 贴纸波普',
          body: '糖果色底、粗墨线与贴纸卡片，把上传、图库、相册和标签页变成轻松有趣的贴纸墙。',
          img: '/images/skins/pop-zh.jpg',
          alt: 'Pop 官方皮肤 — 贴纸墙图库',
        },
        {
          id: 'muse',
          name: 'Muse · 缪斯',
          tag: '官方皮肤包 · 暗夜美术馆',
          body: '曜石暖黑、香槟金细线与衬线展签。默认以暗夜展廊呈现，也可一键切换昼间浅色展厅。',
          img: '/images/skins/muse-zh.jpg',
          alt: 'Muse 官方皮肤 — 暗夜美术馆',
        },
        {
          id: 'lumen',
          name: 'Lumen · 观片台',
          tag: '官方皮肤包 · 精密仪器',
          body: '仪器网格、等宽尺寸信息与键盘快捷键浏览，配合多档密度切换，面向高频查看与整理。',
          img: '/images/skins/lumen-zh.jpg',
          alt: 'Lumen 官方皮肤 — 观片台工作台',
        },
        {
          id: 'tint',
          name: 'Tint · 染色',
          tag: '官方皮肤包 · 取色彩玻',
          body: '从每张照片提取主色，实时染亮卡片色边与空间强调色，完整覆盖全部 6 个皮肤路由。',
          img: '/images/skins/tint-zh.jpg',
          alt: 'Tint 官方皮肤 — 取色玻璃展墙',
        },
      ],
      docsCta: '皮肤安装与管理指南',
      guideCta: '制作自己的皮肤（文档）',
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
          title: '四区界面清晰分工',
          body: '公开首页、成员图库、个人设置与管理后台拆分为四个独立区域。设置、后台与登录认证页始终保持官方布局，确保界面可辨认、好返回。',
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
          title: '6 种存储后端',
          body: '支持本地文件系统、S3 兼容协议（MinIO、R2）、阿里云 OSS、腾讯云 COS、七牛云 Kodo 及 WebDAV。切换后端无需迁移已有数据。',
        },
        {
          icon: 'image',
          title: '图片处理与管理',
          body: '自动生成缩略图（或按策略改为实时渲染），支持可配置的图片压缩与水印。自动提取 EXIF 元数据，支持标签与公开/私有可见性筛选，高级搜索（按关键词、扩展名、日期范围、标签筛选）。支持管理员手动审核。',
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
        ['存储后端', '有限', '9 种后端', '仅本地', '6 种后端'],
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
