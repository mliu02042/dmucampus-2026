# 海大漫游 2026

独立制作的校园外景漫游。网页版提供三维模型及渲染全景，未收录校方实景相册。

## 建模依据

- [大连海事大学学校简介](https://www.dlmu.edu.cn/wzsy/xxgk/xxjj.htm) 的统计数据截至 2026 年 12 月 9 日。网站发布的校园航拍、环形楼、校门、综合楼与教学照片用于建模对照，照片不一定摄于 2026 年。
- [OpenStreetMap](https://www.openstreetmap.org/#map=16/38.8690/121.5240) 的 2026 年 12 月 21 日数据用于建筑、校园边界、道路、桥梁、绿地与心海湖。通过 [Overpass API](https://overpass-api.de/) 读取。原始地理数据 © OpenStreetMap contributors。根据 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供所用的衍生数据，见 assets/campus.js。[署名与版权](https://www.openstreetmap.org/copyright)
- [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) 的 [N38E121 高程栅格](https://s3.amazonaws.com/elevation-tiles-prod/skadi/N38/N38E121.hgt.gz) 用于估算整体地形。为便于步行，局部平滑处理了操场、广场和桥面。
- 覆盖范围以凌海路校区东西山为主。楼宇与附属建筑在地图中的拆分口径不同，不能据此统计校舍数量。建筑外立面、部分名称和高度、校园植被、雕塑、行车设施、校园外建筑及远景为视觉近似。室内未建模。动画、光照和环境声是模拟效果。场景仅作游览，不具备测绘和导航精度。

## 宿舍与图书馆核对

- [海大住宿 · 大连海事大学本科招生网](https://bkzs.dlmu.edu.cn/xxfz/xysh/hdzs.htm) 说明学校有舟海、英华、海华、文华四个学生公寓区，共 38 栋，标准四人间，阳台、公共洗漱间和洗衣设备等为统一配置。
- [学校集中开展学生公寓消防演练](https://news.dlmu.edu.cn/info/1476/794067.htm)（2025-06-12）明确提到瀚海一公寓和英华五公寓，并展示学生公寓外立面。英华五在报道中是住宿学生最多的公寓，模型按公开照片中的浅棕色墙面、深色窗玻璃、浅色窗框和连续楼层水平线重建。
- [大连海事大学学生公寓建设项目（一期）规划调整](https://www.dlhitech.gov.cn/news/view_77416.html)（2025-11-26）提供西山校区新公寓总平面图，可用于核对英华片区周边道路和楼群关系。
- [图书馆官网](https://lib.dlmu.edu.cn/) 及[本馆简介](https://lib.dlmu.edu.cn/bggk/bgjj.html)提供图书馆公开照片。西山图书馆模型采用地上四层的体量、约 23.9 米的建筑高度、格栅幕墙、圆窗和入口台阶。

本轮更新按招生网图书馆外景进一步调整为灰色框架、密集竖向格栅、深色玻璃和圆窗构图。学汇楼两翼中央增加了可穿行的架空通道，Q/E 可在三维模式中升降，属于漫游交互功能。

英华五的楼名在公开地图数据中没有稳定的文字标注，本模型将西山校区英华片区一座 12 层、约 40 米高的无名建筑（OSM ID 1450427822）按学校新闻、规划图和周边楼群关系标为“英华五号公寓”。该楼号属于资料推断，后续若取得校方楼栋图可再校正。

## 西山体育场与英华片区

- [招生网场馆照片](https://bkzs.dlmu.edu.cn/xxfz/xysh/hdss.htm)和[校园开放日报道](https://app.gaokaozhitongche.com/newsguide/h/MX0qaPPg)用于核对西侧露天看台、局部蓝色顶棚、红色主席台、北弯道和东侧直道低看台、护栏、照明和草坪条纹。外轮廓来自[公开地图](https://www.openstreetmap.org/way/96774506)。围栏样式、入口位置、席位与台阶数有估算，南侧与背坡缺少完整视角。
- [消防演练的校方照片](https://news.dlmu.edu.cn/info/1476/794067.htm)用于比对浅棕墙板、分格窗、灰色窗下板、玻璃门、台阶和左侧坡道。门口“信仰坚定 驰而不息 做诚信立学的海大信息人”按 2025 年 6 月的照片重建，2026 年是否仍有这条横幅未核实。门厅位置、背面、屋顶和庭院设施按图估算。
- 英华四架空处结合看台后方照片和[步道](https://www.openstreetmap.org/way/1451564196)定位。柱距、通行高度和立面细节为近似值。地图中的英华五沿用[一栋标为十二层的宿舍](https://www.openstreetmap.org/way/1450427822)的轮廓，楼号仍待校方楼栋图确认。

## 建筑外观和文字核对

- [本科招生网教学楼照片](https://bkzs.dlmu.edu.cn/xxfz/xxhj/jxl.htm)中，学汇楼、远航楼为竖排楼名，老馆立面为“图书馆”和“WEST LIBRARY”。远航楼英文依照实拍竖向排版。字型为近似，未复制原书法。
- [校方广场照片](https://www.dlmu.edu.cn/2024xz/images/pubwq/pice5.jpg)和[2025 年校园开放日报道](https://app.gaokaozhitongche.com/newsguide/h/MX0qaPPg)中可见蓝色横幅，招生网正面照片中横梁为白色。横幅全文、日期及 2026 年具体悬挂情况未核实，模型采用未悬挂横幅的版本。
- [西山校园航拍](https://www.bilibili.com/video/BV12z4y1G7CG/)与[2025 年校园航拍](https://www.bilibili.com/video/BV1Zte1z8Egx/)用于核对内院树阵、十字步道、草坪、教学楼架空通道、屋顶及西山看台。
- [东山航拍](https://www.bilibili.com/video/BV1NH4y1Z7UG/)、[地面视角](https://www.bilibili.com/video/BV1qH4y1r7RB/)、[夜景](https://www.bilibili.com/video/BV1Uh4y167K3/)与[图书馆视频](https://www.bilibili.com/video/BV1Lh4y1y7St/)用于外观比对。[720 云](https://www.720yun.com/t/376jusmkvy8?scene_id=26539662)仅参考可见航拍总览。本站全景由本地模型渲染生成。

本项目为校园外景近似重建。没有测量图的立面比例、结构、树木和雕塑位置按可见影像估计，未核实的背面及非重点建筑采用简化模型。

## 天空、材质与引擎

[Poly Haven](https://polyhaven.com/license) 以 CC0 发布了以下素材，已缩放、调色或合成在本地纹理图集中。

- [Kloofendal 48d Partly Cloudy](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) 与 [Qwantani Dusk](https://polyhaven.com/a/qwantani_dusk_1_puresky)
- [Grass Ground](https://polyhaven.com/a/grass_ground)、[Clean Asphalt](https://polyhaven.com/a/clean_asphalt)、[Concrete Pavement 02](https://polyhaven.com/a/concrete_pavement_02)、[Brick Pavement 02](https://polyhaven.com/a/brick_pavement_02)
- [Brick Wall 02](https://polyhaven.com/a/brick_wall_02)、[Concrete Wall 004](https://polyhaven.com/a/concrete_wall_004)、[Rock Wall 02](https://polyhaven.com/a/rock_wall_02)

三维渲染使用 [Three.js 0.160.1](https://www.npmjs.com/package/three/v/0.160.1)。MIT 协议原文见 vendor/LICENSE-Three.txt。树冠、窗格、模型、图标、地图样式与交互均由本项目在本地构建。
