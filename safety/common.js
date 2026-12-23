// 설문지, 결과 화면, 이야기 화면이 함께 쓰는 질문과 보기
const Q = {
  program: {ask: '어떤 프로그램을 맡고 있나요?', opt: {pe: '체육', art: '미술·공예', music: '음악', sci: '과학·로봇·코딩', cook: '요리', study: '교과·독서', etc: '그 밖의 프로그램'}},
  hurt: {ask: '최근 2년 동안 내 수업에서 아이가 다친 적이 있나요?', opt: {yes: '있다', near: '다칠 뻔한 적만 있다', no: '없다'}},
  whn: {ask: '언제였나요?', opt: {before: '수업 시작 전', during: '수업 중', break: '쉬는 시간·이동 중', after: '수업 끝나고 집에 갈 때'}},
  whr: {ask: '어디였나요?', opt: {gym: '체육관·운동장', room: '교실', hall: '복도·계단·화장실', out: '학교 밖', etc: '그 밖의 곳'}},
  how: {ask: '어떻게 다쳤나요?', opt: {bump: '부딪힘', fall: '넘어짐', twist: '삐끗함', cut: '베임·찔림', pinch: '끼임·눌림', throat: '목에 걸림·알레르기', burn: '화상', etc: '그 밖의 일'}},
  hard: {ask: '그때 무엇이 가장 어려웠나요?', opt: {who: '어디에 알릴지', aid: '응급처치', rest: '남은 아이들 챙기기', parent: '보호자 연락', duty: '책임과 보상', etc: '그 밖의 일'}},
  story: {ask: '그때 일을 한두 줄로 적어 주세요'}
};
const API = window.SURVEY_TEST || async function (name, args) {
  const r = await fetch('https://fzxvflrskpdskktibcsq.supabase.co/rest/v1/rpc/' + name, {
    method: 'POST',
    headers: {apikey: 'sb_publishable_EFzPdaJaR9J8Cm3maaaFaA_sFlgtxux', 'Content-Type': 'application/json'},
    body: JSON.stringify(args || {}),
    signal: AbortSignal.timeout(12000)
  });
  if (!r.ok) throw new Error(r.status);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
};
