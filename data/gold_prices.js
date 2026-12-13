// 金价数据：页面对外脚本加载，兼容 file:// 与 http 环境
// 注意：整条不展示的记录请放入 gold_prices_hidden.js，不要写在这里
// 当前状态：金价全部隐藏，对外不公布任何价格；恢复公布时把条目从 gold_prices_hidden.js 移回此处即可
window.GOLD_PRICES = {
  "meta": {
    "title": "金玉满堂 · 慕联金价发布",
    "currency": "文/克"
  },
  "prices": []
}
