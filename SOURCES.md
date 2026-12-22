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
- [图书馆官网](https://lib.dlmu.edu.cn/) 及[本馆简介](https://lib.dlmu.edu.cn/bggk/bgjj.html)提供图书馆公开照片。西山图书馆模型采用大面积玻璃幕墙、白色竖向构件、深色入口标牌和临水台阶等可辨识特征。

本轮更新按招生网图书馆外景进一步调整为灰色框架、密集竖向格栅、深色玻璃和圆窗构图。学汇楼两翼中央增加了可穿行的架空通道，Q/E 可在三维模式中升降，属于漫游交互功能。

英华五的楼名在公开地图数据中没有稳定的文字标注，本模型将西山校区英华片区一座 12 层、约 40 米高的无名建筑（OSM ID 1450427822）按学校新闻、规划图和周边楼群关系标为“英华五号公寓”。该楼号属于资料推断，后续若取得校方楼栋图可再校正。

## 天空、材质与引擎

[Poly Haven](https://polyhaven.com/license) 以 CC0 发布了以下素材，已缩放、调色或合成在本地纹理图集中。

- [Kloofendal 48d Partly Cloudy](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) 与 [Qwantani Dusk](https://polyhaven.com/a/qwantani_dusk_1_puresky)
- [Grass Ground](https://polyhaven.com/a/grass_ground)、[Clean Asphalt](https://polyhaven.com/a/clean_asphalt)、[Concrete Pavement 02](https://polyhaven.com/a/concrete_pavement_02)、[Brick Pavement 02](https://polyhaven.com/a/brick_pavement_02)
- [Brick Wall 02](https://polyhaven.com/a/brick_wall_02)、[Concrete Wall 004](https://polyhaven.com/a/concrete_wall_004)、[Rock Wall 02](https://polyhaven.com/a/rock_wall_02)

三维渲染使用 [Three.js 0.160.1](https://www.npmjs.com/package/three/v/0.160.1)。MIT 协议原文见 vendor/LICENSE-Three.txt。树冠、窗格、模型、图标、地图样式与交互均由本项目在本地构建。
