---
sidebar_position: 14
title: 开发 API 与 SPI
---

# 开发 API 与 SPI

通过 Bukkit ServicesManager 获取 API：

```java
FluxMenuApi api = Bukkit.getServicesManager().load(FluxMenuApi.class);
api.open(player, "controls");
api.open(player, "controls", Map.of("custom", "值"));
Optional<Object> v = api.getState(player, "volume");        // 点路径：volume、dlg.nickname
boolean ok = api.setState(player, "volume", 80);             // 主线程；Boolean/Number/String
api.registerStateListener((player, menuId, key, oldValue, newValue) -> { ... });
api.close(player);
api.reload();
```

- 状态监听只在值确实变化时于主线程回调；同一监听器重复注册只生效一次；注销后不再触发。
- API/控制台打开不受菜单权限校验限制（受信入口）；玩家命令与菜单 `open` 动作受权限限制。

## 自定义控件 SPI

实现 `io.github.lico16zy.fluxmenu.api.CustomElementType`（id 必须带命名空间，如 `myplugin:gauge`），通过 `api.registerElementType(type)` 注册：

- `render(ctx, fields)` 用 `CustomRenderContext` 的 `rect/text/getState/setState` 绘制与读写状态。
- `onClick(...)` 处理交互。
- 可选覆写 `defaultWidth/defaultHeight/interactive/stateful/defaultRefreshTicks/validate`。
- 主题 `controller` 可把基础 type 替换成自定义 type。

## 自定义动画 SPI

实现 `io.github.lico16zy.fluxmenu.api.CustomAnimationType`（id 带命名空间），`frame(Input)` 返回 `Frame(alpha, scaleX, scaleY, offsetX, offsetY)`；`api.registerAnimationType(type)` 注册后在元素/主题动画配置中作为 `type` 使用。
