/* v44 — 바로가기: 엔지니어링 기술자 평균임금(노임단가) 통계 */
(function(){
  const g = (window.LINKS || []).find(x => x.g === "엔지니어링 대가 · 실적"); if(!g) return;
  const it = {n:"엔지니어링 기술자 평균임금 (KOSIS)", u:"https://kosis.kr/statHtml/statHtml.do?orgId=372&tblId=TX_37201_A000",
    d:"엔지니어링 노임단가 — 기술등급(기술사·특급·고급·중급·초급 등)·기술부문별 평균임금 통계 (1994년~, 매년 갱신). 실비정액가산식 대가의 직접인건비 산정에 사용"};
  if(!g.items.some(x => x.u === it.u)) g.items.splice(1, 0, it);
})();
