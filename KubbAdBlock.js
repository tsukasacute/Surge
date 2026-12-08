// 酷播 kubb.tv 去廣告
// 改寫 /v3/video/play 回應：移除片頭影片廣告與暫停廣告
// 片頭廣告 = flvPathList 中帶有點擊連結 (link: ppt.kubb.tv/c/c) 的項目，正片的 link 為空

let body = $response.body;

try {
  const obj = JSON.parse(body);
  const info = obj && obj.data && obj.data.info;

  if (Array.isArray(info)) {
    for (const item of info) {
      if (Array.isArray(item.flvPathList)) {
        const kept = item.flvPathList.filter((p) => !p.link);
        if (kept.length) item.flvPathList = kept; // 全被濾掉就保留原樣，避免無法播放
      }
      if (Array.isArray(item.pauseData)) item.pauseData = [];
      if (Array.isArray(item.startData)) item.startData = [];
      if ("maxFrontAds" in item) item.maxFrontAds = 0;
    }
    body = JSON.stringify(obj);
  }
} catch (e) {
  console.log("KubbAdBlock: " + e);
}

$done({ body });
