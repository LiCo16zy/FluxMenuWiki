---
sidebar_position: 13
title: matrix 变换
---

# matrix

所有元素都可写可选 `matrix`（四元数/矩阵变换），写法仿 CE / 展示实体：

```yaml
matrix:
  translation: [0, 0, 0]        # 方块单位，默认 [0,0,0]
  left_rotation: [0, 0, 0, 1]   # 四元数 [x,y,z,w]，默认 [0,0,0,1]
  right_rotation: [0, 0, 0, 1]  # 可选
  scale: [1, 1, 1]              # 默认 [1,1,1]
```

或 16 个浮点数的**行优先** 4×4 矩阵：

```yaml
matrix: [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]
```

- 合成顺序：`T × L × S × R`（先 right_rotation → scale → left_rotation → translation）。
- 坐标轴：X 向右、Y 向上、Z 朝向观看者；旋转/缩放以**元素中心**为轴心，`translation` 在父级坐标系中、单位为方块。
- **继承父级**：元素自身矩阵与祖先链相乘（`window` 的 matrix 会作用于其布局后代）；顶层无父级时单位矩阵。
- 只影响绘制，不影响流式布局/自动尺寸计算。
- hover/点击：对元素有效矩阵做一次逆变换映射回未变换矩形判定与控件局部坐标（`matrix` 主要预留自定义视觉效果，当前为平面近似）。
- 例：绕 Z 轴旋转 30° 的文本：

```yaml
matrix:
  left_rotation: [0, 0, 0.258819, 0.965926]
```

演示菜单：`/fluxmenu open matrix`。