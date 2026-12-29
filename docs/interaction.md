---
sidebar_position: 10
title: 交互与点击检测
---

# 交互与点击检测

## 命中检测

- 服务端每 tick 用玩家视线与菜单屏幕平面求交，得到画布坐标，再按每个元素的几何矩形判断 hover。
- `z-order: true`（默认）：只有最上层的可交互元素响应；`z-order: false`：重叠的可交互元素全部响应。
- 元素可用 `matrix` 变换，hover/点击会对该元素的有效矩阵做**一次逆变换**后再按现有矩形判定，见 [matrix](matrix.md)。

## 左键与右键

- 左键/右键交互通过 `PlayerInteractEvent`（主手去重，不忽略 cancelled 的空气点击）、实体交互事件与 `EntityDamageByEntityEvent` 拦截；180ms 点击防抖。
- **原版限制**：主副手都为空且准星指向空气时，客户端不发送交互包，`PlayerInteractEvent` 不会触发；持任意物品或右键方块/实体时正常。
- 持物品时右键走上述事件路径；控件上的右键语义：按钮触发 `use`，开关/单选等有右键行为，滑块右键跳值，`open`/`chat`/`dialog` 等可由右键触发。

## 空手右键点击层（可选）

菜单顶层写 `detect-use-with-interaction: true` 时才启用；默认 `false` 完全不创建 Interaction 实体。

开启后：

- 条件：玩家主副手都为空，且准星悬停在可右键交互的控件上（`hover-zone` 不算）。
- 每个需要的查看者惰性创建/复用一个隐形 `Interaction` 实体，命中盒 `0.6 × 0.6 × 0.7`（约 1/4 方块体积），中心对准视线前方 1.5 格的准星点（底边在实体 Y 处，因此实体放在准星点下方半个高度）。
- **惰性跟随**：只有首次定位或准星点相对实体漂移超过阈值（水平 0.18、垂直 0.20 格）才传送；静止瞄准不产生每 tick 的实体移动包。
- 实体默认对所有玩家隐藏，只对满足条件的玩家 `showEntity`；离开悬停、拿起物品、切换世界、关闭菜单或移除查看者时立即隐藏/移除（离开菜单时销毁）。
- 左/右键由会话每 tick 轮询 `Interaction#getLastAttack()/getLastInteraction()` 的时间戳变化判定（真实客户端的 `interact_at` 包），点击请求在遍历后统一分发；无需修改 `entity_interaction_range` 属性。
- `hover-zone` 不启用点击层；无权限/无权菜单的打开动作在动作执行前校验。

示例：

```yaml
theme: default
detect-use-with-interaction: true
window: {width: 5.2, height: 3.0}
elements:
  - {type: checkbox, id: enable, width: 2.4, height: 0.4, text: "启用公告", default: true}
```

注意：Interaction 实体会拦截该玩家对它的左键；开启菜单后请避免依赖同时点到交互实体。