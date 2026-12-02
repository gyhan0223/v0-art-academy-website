import { WINTER_CAMP_TUITION } from "@/lib/winter-camp";

export default function WinterCampTuition() {
  const { winterFirstFourWeeks, discountedFinalFourWeeks } = WINTER_CAMP_TUITION;
  const total = winterFirstFourWeeks + discountedFinalFourWeeks;

  return (
    <>
      <p>8주 일괄 등록 기준 {total.toLocaleString("ko-KR")}원</p>
      <p>수학·서류전형 지도 비용은 별도이며, 학생별 구성은 방문 상담에서 안내드립니다.</p>
    </>
  );
}
