# 早八生存局——今天翘不翘？

面向《博弈论》与《微观经济学》课堂的实时联机实验游戏，通过「去上课还是翘课」演示不完全信息静态博弈与贝叶斯纳什均衡。教师开房投屏，学生手机扫码入座并同时选择行动，大屏实时汇总出勤结果与排行榜，并内置 5 页可切换的交互课件。

## 文档导航

- [教师手册](docs/教师手册.md)：课前操作、默认参数、三种玩法与点名规则、课堂流程及现场处理。
- [课堂讲义](docs/课堂讲义.md)：统一符号表、收益矩阵、30 人有限班推导与课后思考题。

## 快速开始

需要 Node.js 22+。

```bash
npm install
npm run dev
```

开发模式下前端运行于 `http://localhost:5173`，后端运行于 `http://localhost:3000`。生产构建与启动：

```bash
npm run build
npm start
```

打开 `http://localhost:3000`，点击「我是老师，开一局」创建房间。在 `localhost` 下打开主持台时，大屏二维码会自动替换为本机局域网 IP；学生连接同一校园网或 Wi-Fi 即可扫码入座（若改用局域网地址打开主持台，重输 4 位 PIN 即可接管）。

## 常用命令

```bash
npm run typecheck  # 前后端与脚本 TypeScript 类型检查
npm test           # 游戏逻辑与有限人数 BNE 单元测试
npm run smoke      # 启动临时服务走通开房、加入、发牌、摇签、收卷与结算
npm run loadtest   # Socket.IO 并发压测（默认 40 人，LOAD_PLAYERS=120 可调；CPU/RSS 统计仅限 Linux）
```

## 自定义角色文案

`data/早起自律人.txt` 与 `data/起床困难户.txt` 每行一条角色文案，以 `#` 开头的行为注释。服务端在启动时读取这两个文件，首页静态卡片则在 `npm run build` 时打包；修改文案后需重新构建并重启服务。

## 目录结构

```text
server/   Express API、Socket.IO、房间状态流转与 BNE 求解
src/      React 前端、主持台、学生端与 5 页交互课件
data/     两类角色的文案池
docs/     教师手册与课堂讲义
scripts/  单元测试、端到端冒烟与并发压测脚本
public/   站点图标与 Noto CJK 字体子集
```

## 部署

根目录提供多阶段 [Dockerfile](Dockerfile)：

```bash
docker build -t zaoba-survival .
docker run --rm -p 3000:3000 zaoba-survival
```

指定端口或直接使用 Node.js 启动：

```bash
docker run --rm -p 8080:8080 -e PORT=8080 zaoba-survival
HOST=0.0.0.0 PORT=8080 npm start
```

运行边界：
- 前置 Nginx 或 Caddy 反向代理时，须转发 `/socket.io` 的 WebSocket 连接。
- 房间状态保存在内存中，服务重启后会清空。
- 4 位主持 PIN 仅用于教室内控场，不具备鉴权与限流能力；公网部署须在反代层添加访问控制。

## 许可证

代码以 [MIT License](LICENSE) 开源；`public/fonts/` 下的 Noto 字体子集遵循 [SIL Open Font License 1.1](public/fonts/OFL.txt)。
