"use client";

/**
 * 모바일 전용 하단 고정 바 — 첫 화면 절반만 지나도 나타나 신청 동선을 항상 유지한다.
 * 윈터스쿨 개요와 하위 페이지 모두에서 쓴다. 상담 폼이 없는 하위 페이지에서는
 * "전화 상담 요청"이 /winter#consult-form으로 이동한다.
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, CalendarCheck, PenLine } from "lucide-react";
import { CAMP_INFO } from "@/lib/winter-camp";
import { NAVER_BOOKING_WINTER_URL } from "@/lib/contact";
import { CONSULT_HREF, goToConsult } from "@/components/winter/shared";

export default function MobileActionBar() {
  const [isMobile, setIsMobile] = useState(false);
  const [visible, setVisible] = useState(false);
  const [barHeight, setBarHeight] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onScroll = () =>
      setVisible(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const bar = barRef.current;
    if (!visible || !isMobile || !bar) return;

    const measure = () => setBarHeight(bar.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [isMobile, visible]);

  if (!isMobile) return null;

  return (
    <>
      {visible && <div aria-hidden style={{ height: barHeight }} />}
      <AnimatePresence>
        {visible && (
          <motion.div
            ref={barRef}
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            // 상담·전화·방문 예약의 세 경로. 톡톡·문자는 상담 영역에서 제공한다.
            data-winter-placement="winter_mobile_bar"
            aria-label="윈터스쿨 상담과 방문 예약"
            className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-[1.6fr_0.8fr_1.2fr] gap-2 border-t border-white/10 bg-black/90 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md md:hidden"
          >
            <a
              href={NAVER_BOOKING_WINTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="네이버에서 방문 상담 예약"
              className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl bg-[#03C75A] px-1 py-2 text-black"
            >
              <CalendarCheck size={17} aria-hidden />
              <span className="text-xs font-bold">방문 상담 예약</span>
            </a>
            <a
              href={CAMP_INFO.phoneTel}
              aria-label={`홍대 본원 전화 ${CAMP_INFO.phone}`}
              className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl border border-white/15 py-2 text-white"
            >
              <Phone size={17} aria-hidden />
              <span className="text-xs font-medium">본원 전화</span>
            </a>
            <Link
              href={CONSULT_HREF}
              onClick={goToConsult}
              className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl border border-white/15 px-1 py-2 text-white"
            >
              <PenLine size={17} aria-hidden />
              <span className="text-xs font-medium">전화 상담 요청</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
