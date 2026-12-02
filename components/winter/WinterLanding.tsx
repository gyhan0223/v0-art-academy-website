"use client";

/**
 * 윈터스쿨 개요(/winter) — 결정에 필요한 것만 남긴 짧은 페이지.
 *
 * 섹션 흐름:
 *  1. 히어로: 헤드라인 + 즉시 CTA + 긴급성(D-day·정원)
 *  2. 대상 · 정원 · 기간
 *  3. 겨울 8주의 비중 배분 (평일 학과 · 주말 실기)
 *  4. 1주차 진단 → 8주차 재측정
 *  5. 격주 리포트 샘플 1장
 *  → CTA
 *  6. 하위 페이지 카드 4개 (일과표 · 강사진 · 사진 · 성적 향상 사례)
 *  7. 상담 신청 (폼 · 수강료 · 환불 규정 · 오시는 길)
 *
 * 상세 내용은 각 하위 페이지가 맡는다. 여기에 다시 붙이지 말 것.
 * 상세 근거: docs/winter-cro-redesign.md
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Users,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CalendarClock,
  Images,
  TrendingUp,
  MessageSquare,
  MessageCircle,
  ClipboardCheck,
  Repeat,
  Target,
} from "lucide-react";
import {
  CAMP_INFO,
  WINTER_PAGES,
  SMS_HREF,
  KAKAO_CHANNEL_URL,
  getCapacityLabel,
} from "@/lib/winter-camp";
import { REPORT_SAMPLE } from "@/lib/winter-report";
import { getPhotosByCategory } from "@/lib/winter-gallery";
import CtaBand from "@/components/winter/CtaBand";
import ManagementOverview from "@/components/winter/ManagementOverview";
import {
  WINTER_CONSULT_DESCRIPTION,
} from "@/lib/winter-consultation";
import ConsultForm from "@/components/winter/ConsultForm";
import MobileActionBar from "@/components/winter/MobileActionBar";
import ReportSample from "@/components/winter/ReportSample";
import { NaverTalkButton } from "@/components/academy/NaverTalk";
import { NaverBookingButton } from "@/components/academy/NaverBooking";
import { NAVER_BOOKING_WINTER_URL } from "@/lib/contact";
import {
  fadeUp,
  SectionHead,
  WinterTabs,
  CONSULT_HREF,
  goToConsult,
} from "@/components/winter/shared";

/* --------------------------------- 데이터 ---------------------------------- */

/** 1주차 진단 → 8주차 재측정 — 윈터스쿨이 결과를 확인하는 방식 */
const MEASURE_STEPS = [
  {
    step: "1주차",
    title: "진단고사",
    desc: "입소 첫 주에 국어·영어·탐구의 현재 학습 수준을 확인합니다. 과목별로 보완할 부분과 8주 목표를 정합니다.",
    icon: ClipboardCheck,
  },
  {
    step: "2~7주차",
    title: "매주 확인",
    desc: "주 2회 국어·영어 모의고사와 평일 매일 밤 영단어 100개 시험으로 학습량을 숫자로 남깁니다. 격주 리포트로 그 기록을 학부모님께 보내드립니다.",
    icon: Repeat,
  },
  {
    step: "8주차",
    title: "재측정",
    desc: "1주차와 같은 기준으로 다시 응시합니다. 8주 동안 무엇이 얼마나 올랐는지, 무엇이 남았는지 숫자로 확인하고 3월 이후 계획까지 잡아 드립니다.",
    icon: Target,
  },
];

/** 하위 페이지 카드에 붙일 아이콘 */
const PAGE_ICONS: Record<string, typeof CalendarClock> = {
  "/winter/schedule": CalendarClock,
  "/winter/teachers": Users,
  "/winter/gallery": Images,
  "/winter/results": TrendingUp,
};

/* ------------------------------- 하위 컴포넌트 ------------------------------- */

function DdayBadge() {
  const [dday, setDday] = useState<number | null>(null);

  useEffect(() => {
    const deadline = new Date(`${CAMP_INFO.deadlineISO}T23:59:59+09:00`);
    setDday(Math.ceil((deadline.getTime() - Date.now()) / 86_400_000));
  }, []);

  if (dday === null) return null;

  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
      <CalendarDays size={14} />
      {dday > 0
        ? `접수 마감까지 D-${dday}`
        : dday === 0
          ? "오늘 접수 마감"
          : "접수가 마감되었습니다"}
    </span>
  );
}

function KakaoTalkButton() {
  // TODO: 2026년 9월 카카오톡 채널 개설 후 lib/winter-camp.ts의 KAKAO_CHANNEL_URL만 채우면 노출됨
  if (!KAKAO_CHANNEL_URL) return null;

  return (
    <a
      href={KAKAO_CHANNEL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-[#FEE500] px-7 py-3.5 text-sm font-bold text-black transition-opacity hover:opacity-85"
    >
      <MessageCircle size={15} />
      카카오톡 문의
    </a>
  );
}

/* --------------------------------- 페이지 ---------------------------------- */

export default function WinterLanding() {
  return (
    <main className="bg-background text-foreground pb-20 md:pb-0">
      {/* ============ [1] 히어로 ============ */}
      {/* pt: 알림 띠가 붙은 사이트 헤더(모바일에서 두 줄까지 늘어난다) 아래로 메뉴 줄을 내린다 */}
      <section className="relative flex min-h-dvh flex-col overflow-hidden px-6 pt-36 pb-12 md:pt-32">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/winter/hero.jpg)" }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/75" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background"
          aria-hidden
        />

        {/* 하위 페이지에서 넘어와도 같은 자리에 같은 줄이 보이도록, 개요에도 화면 상단에 둔다 */}
        <WinterTabs className="relative z-10 mx-auto w-full max-w-4xl" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center pt-4 text-center md:pt-8">
          <p className="mb-2 text-sm font-semibold text-accent">
            {CAMP_INFO.name} · 홍대 본원
          </p>
          <h1 className="text-[clamp(1.875rem,8vw,2.5rem)] font-black leading-tight tracking-tight text-white break-keep md:text-6xl lg:text-7xl">
            미대입시 8주 기숙 윈터스쿨
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/80 break-keep md:mt-5 md:text-xl">
            평일 국어·영어·탐구 직강, 주말 목표 대학 유형 실기
          </p>
          <p className="mt-2 text-sm font-semibold text-white md:text-base">
            {CAMP_INFO.period}
          </p>

          <div
            data-winter-placement="winter_hero"
            className="mt-4 flex w-full flex-col items-center gap-2 sm:mt-7 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3"
          >
            <NaverBookingButton
              className="min-h-12 w-full px-6 py-3 text-base sm:w-auto"
              href={NAVER_BOOKING_WINTER_URL}
              label="방문 상담 예약"
            />
            <a
              href={CAMP_INFO.phoneTel}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/50 sm:w-auto sm:px-6"
            >
              <Phone size={16} aria-hidden />
              홍대 본원 전화 {CAMP_INFO.phone}
            </a>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <Link
                href={CONSULT_HREF}
                onClick={goToConsult}
                className="rounded px-1 py-2 text-sm font-medium text-white underline underline-offset-4 hover:text-accent"
              >
                전화 상담 요청
              </Link>
              <NaverTalkButton className="px-3 py-2 text-sm" />
            </div>
          </div>

          {/* 긴급성 — D-day + 정원 */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <DdayBadge />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-semibold text-white">
              <Users size={14} className="text-accent" />
              {getCapacityLabel()}
            </span>
          </div>

          <p className="mt-3 text-[13px] text-white/55">
            {WINTER_CONSULT_DESCRIPTION}
          </p>

        </div>
      </section>

      {/* ============ [2] 대상 · 정원 · 기간 ============ */}
      <section className="border-y border-white/5 bg-[#05050a] px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            내 상황에 맞는 겨울 준비
          </h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {[
              { title: "예비 고2 (현재 고1)", detail: "미대 준비 방향 잡기", href: "/winter/grade-11", placement: "winter_grade11" },
              { title: "예비 고3 (현재 고2)", detail: "목표 대학 기준으로 우선순위 정하기", href: "/winter/grade-12", placement: "winter_grade12" },
              { title: "재수 준비생", detail: "수능 이후 재수 계획 점검하기", href: "/winter/retake", placement: "winter_retake" },
            ].map(({ title, detail, href, placement }) => (
              <Link
                key={href}
                href={href}
                data-winter-placement={placement}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/5 p-4 transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                <span>
                  <span className="block font-bold text-white">{title}</span>
                  <span className="mt-1 block text-sm text-white/75">{detail}</span>
                </span>
                <ArrowRight size={17} className="shrink-0 text-accent" aria-hidden />
              </Link>
            ))}
          </div>

          <motion.div
            {...fadeUp}
            className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4"
          >
            {[
              { label: "대상", value: CAMP_INFO.target },
              {
                label: "정원",
                value: `${CAMP_INFO.capacity} (${CAMP_INFO.capacityNote})`,
              },
              { label: "기간", value: CAMP_INFO.period },
              { label: "접수마감", value: CAMP_INFO.deadline },
            ].map((info) => (
              <div
                key={info.label}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-5"
              >
                <p className="text-[12px] tracking-widest text-white/50 uppercase">
                  {info.label}
                </p>
                <p className="mt-2 text-[15px] font-semibold leading-snug text-white break-keep">
                  {info.value}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.p
            {...fadeUp}
            className="mt-6 text-center text-[15px] leading-relaxed text-white/65 break-keep"
          >
            {CAMP_INFO.venueName}에서 진행하는 8주 기숙 과정입니다. 2월 말
            윈터스쿨이 끝나면 예비 고2·고3은 학교로 돌아가고, 재수생은 3월 문을
            여는 파주 기숙학원으로 그대로 이어집니다.
          </motion.p>

          {/* 재수생 학부모가 가장 먼저 묻는 것 — "2월 말에 끝나면 그다음은" */}
          <motion.div {...fadeUp} className="mt-8">
            <Link
              href="/gisuk"
              className="group flex flex-col gap-3 rounded-2xl border border-accent/30 bg-accent/[0.06] px-6 py-6 transition-colors hover:border-accent/60 sm:flex-row sm:items-center sm:justify-between md:px-8"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                  재수생
                </p>
                <p className="mt-2 text-base font-bold text-white break-keep md:text-lg">
                  1~2월에 미리 시작해, 3월에 끊기지 않고 이어갑니다
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70 break-keep">
                  겨울 8주 동안 국어·영어·탐구를 먼저 올려두고, 3월 문을 여는
                  파주 기숙학원 정규 과정으로 그대로 넘어갑니다. 재수 첫 달을
                  적응하는 데 쓰지 않아도 됩니다.
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent transition-transform group-hover:translate-x-1">
                파주 기숙학원 보기
                <ArrowRight size={15} />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-12 md:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            실기실과 생활관을 먼저 확인하세요
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {(["실기실", "기숙사"] as const)
              .flatMap((category) => getPhotosByCategory(category).slice(0, 1))
              .map((photo) => (
                <figure key={photo.src} className="overflow-hidden rounded-xl border border-white/15">
                  <div className="relative aspect-[4/3]">
                    <Image src={photo.src} alt={photo.caption} fill sizes="(max-width: 768px) 45vw, 430px" className="object-cover" />
                  </div>
                  <figcaption className="px-3 py-2 text-sm text-white/80">{photo.caption}</figcaption>
                </figure>
              ))}
          </div>
          <Link href="/winter/gallery" className="mt-4 inline-block text-sm font-semibold text-accent underline underline-offset-4">
            공간 사진과 기숙 생활 안내 보기
          </Link>

          <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5 md:p-7" data-winter-placement="winter_visit_preview">
            <h3 className="text-lg font-bold text-white">방문 상담에서 확인하는 것</h3>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-white/80">
              <li>현재 성적과 실기 준비 상황</li>
              <li>이번 겨울에 먼저 보완할 학과·실기 과제</li>
              <li>생활관과 실기실, 기숙 생활 방식</li>
            </ul>
            <NaverBookingButton
              href={NAVER_BOOKING_WINTER_URL}
              label="방문 상담 예약"
              className="mt-4 min-h-11 px-5 py-2 text-sm"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="winter-faq-title" className="border-y border-white/5 bg-[#05050a] px-6 py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 id="winter-faq-title" className="text-2xl font-bold text-white md:text-3xl">
            방문 상담과 기숙 생활 FAQ
          </h2>
          <div className="mt-5 divide-y divide-white/10 rounded-xl border border-white/15">
            {[
              {
                question: "방문 상담은 어떻게 예약하나요?",
                answer: "네이버 예약에서 날짜와 시간을 선택해 신청해 주세요. 홍대 본원에서 신청을 확인한 뒤 예약을 확정합니다.",
              },
              {
                question: "상담에 무엇을 가져가면 되나요?",
                answer: "최근 성적표나 실기작이 있다면 가져오세요. 준비된 자료를 바탕으로 이번 겨울에 보완할 학과·실기 과제를 함께 살펴봅니다.",
              },
              {
                question: "기숙 중 휴대폰을 사용하거나 부모님과 통화할 수 있나요?",
                answer: "휴대폰은 집에 두고 입소하며 기숙 기간에는 소지하지 않습니다. 학생과 통화가 필요하면 홍대 본원으로 전화해 주세요.",
              },
              {
                question: "남녀 생활관과 야간 관리는 어떻게 운영되나요?",
                answer: "남학생과 여학생의 생활관을 분리해 운영하고, 야간에도 관리 인력이 상주합니다.",
              },
              {
                question: "기숙 중 아이가 아프면 어떻게 하나요?",
                answer: "건강에 이상이 있으면 관리 인력이 병원에 동행하고, 학부모님께 즉시 연락드립니다.",
              },
            ].map(({ question, answer }) => (
              <details key={question} className="group px-4 md:px-5">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-accent md:text-base [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden className="shrink-0 text-lg text-accent group-open:rotate-45">+</span>
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-white/80 break-keep">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ============ [3] 왜 학과가 먼저인가 ============ */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionHead
            en="Why Balance"
            ko={
              <>
                수업부터 생활까지,
                <br />
                아이의 하루를 연결합니다
              </>
            }
          />

          <ManagementOverview />
        </div>
      </section>

      {/* ============ [4] 1주차 진단 → 8주차 재측정 ============ */}
      <section id="report-preview" className="scroll-mt-36 border-y border-white/5 bg-[#05050a] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionHead
            en="Diagnose & Retest"
            ko="1주차에 재고, 8주차에 다시 잽니다"
            sub="진단으로 계획을 세우고, 기록과 피드백으로 다음 학습을 조정합니다."
          />

          <div className="grid gap-4 md:grid-cols-3">
            {MEASURE_STEPS.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:p-8"
              >
                <div className="flex items-center gap-2.5">
                  <item.icon
                    size={20}
                    strokeWidth={1.5}
                    className="text-accent"
                  />
                  <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[12px] font-semibold tracking-wide text-accent">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-lg md:text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70 break-keep">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* ---- 격주 리포트 샘플 1장 ---- */}
          <motion.div
            {...fadeUp}
            className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-10"
          >
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[12px] tracking-[0.25em] text-accent uppercase">
                Report
              </p>
              <h3 className="mt-3 text-2xl md:text-3xl font-bold text-white break-keep">
                2주에 한 번, 숫자로 보내드립니다
              </h3>
              <p className="mt-4 text-[15px] md:text-base leading-relaxed text-white/70 break-keep">
                모의고사 점수와 단어 시험 결과, 자기주도 학습 시간과 생활 상황을
                정리해 격주로 학부모님께 발송합니다. 8주가 끝난 뒤에 결과를
                받아보는 것이 아니라, 진행되는 동안 계속 확인하실 수 있습니다.
              </p>
            </div>

            <figure className="mt-8">
              <ReportSample />
              <figcaption className="mt-3 text-center text-[13px] text-white/50 break-keep">
                {REPORT_SAMPLE.caption}
              </figcaption>
            </figure>

            <div className="mt-8 text-center">
              <Link
                href="/winter/results"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                학습·생활 관리 자세히 보기
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <CtaBand
        headline={
          <>
            아이에게 필요한 관리가 무엇인지
            <br className="md:hidden" /> 먼저 함께 확인합니다
          </>
        }
        sub="우리 아이에게 맞는 과정인지, 상담으로 확인해 보세요."
      />

      {/* ============ [5] 하위 페이지 카드 4개 ============ */}
      <section className="border-y border-white/5 bg-[#05050a] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionHead
            en="More"
            ko="더 자세히 보기"
            sub="일과·강사진·공간·관리 방식은 각 페이지에서 확인하실 수 있습니다."
          />

          <div className="grid gap-4 md:grid-cols-2">
            {WINTER_PAGES.map((page, i) => {
              const Icon = PAGE_ICONS[page.href];
              return (
                <motion.div
                  key={page.href}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  <Link
                    href={page.href}
                    className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-accent/40 hover:bg-accent/[0.04]"
                  >
                    {Icon && (
                      <Icon
                        size={22}
                        strokeWidth={1.5}
                        className="mt-1 shrink-0 text-accent"
                      />
                    )}
                    <span className="flex-1">
                      <span className="block text-[12px] tracking-[0.25em] text-white/45 uppercase">
                        {page.en}
                      </span>
                      <span className="mt-1.5 flex items-center gap-1.5 text-lg md:text-xl font-bold text-white">
                        {page.label}
                        <ArrowUpRight
                          size={17}
                          className="text-white/30 transition-colors group-hover:text-accent"
                        />
                      </span>
                      <span className="mt-2 block text-[15px] leading-relaxed text-white/70 break-keep">
                        {page.desc}
                      </span>
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ [6] 상담 신청 ============ */}
      <section
        data-winter-placement="winter_contact_section"
        id="contact"
        className="px-6 py-24 md:py-32"
      >
        <div className="mx-auto max-w-3xl">
          <SectionHead
            en="Apply"
            ko="우리 아이에게 맞는지 함께 확인하세요"
            sub={
              <>
                접수 마감 {CAMP_INFO.deadline} · 정원 {CAMP_INFO.capacity} (
                {CAMP_INFO.capacityNote})
              </>
            }
          />

          <motion.div {...fadeUp}>
            <ConsultForm />
          </motion.div>

          {/* 수강료 안내 */}
          <motion.div
            {...fadeUp}
            className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10 text-center"
          >
            <p className="text-[12px] tracking-[0.25em] text-white/50 uppercase">
              8주 전 과정 수강료
            </p>
            <p className="mt-4 text-3xl md:text-4xl font-black text-white">
              방문 상담 안내
            </p>
            <p className="mt-3 text-[15px] md:text-base leading-relaxed text-white/70 break-keep">
              {CAMP_INFO.tuitionIncludes}
            </p>
            <p className="mt-4 text-sm text-white/75">
              학생별 수업 구성과 등록 조건은 방문 상담에서 안내드립니다.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={CAMP_INFO.phoneTel}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-black transition-opacity hover:opacity-85"
              >
                <Phone size={15} />
                수강료 상담 {CAMP_INFO.phone}
              </a>
              {/* 개별 과정 구성 문의 후 방문 날짜를 정할 수 있게 */}
              <NaverBookingButton
                className="px-7 py-3.5 text-sm"
                label="방문 일정 예약"
                href={NAVER_BOOKING_WINTER_URL}
              />
              {/* 문자 문의 — 데스크톱은 문자 앱이 없어 모바일에서만 노출 */}
              <a
                href={SMS_HREF}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:border-white/50 md:hidden"
              >
                <MessageSquare size={15} />
                문자 문의
              </a>
              {/* 금액이 걸린 자리 — "식비는 포함인가요" 같은 질문을 받아 줄 창구 */}
              <NaverTalkButton className="px-7 py-3.5 text-sm" />
              <KakaoTalkButton />
            </div>

            <Link
              href="/tuition"
              className="mt-6 inline-block text-[13px] text-white/50 underline underline-offset-4 transition-colors hover:text-white/80"
            >
              교육청 등록 교습비 고지 보기 (학원등록번호 제02201000109호)
            </Link>
          </motion.div>

          {/* 환불 규정 — 교육청 환불규정 제18조 제3호 (접지 않고 항상 펼쳐 노출) */}
          <motion.div
            {...fadeUp}
            className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:p-9"
          >
            <h3 className="text-base md:text-lg font-bold text-white">
              환불 규정 안내
            </h3>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-white/70 break-keep">
              <p>
                중도 퇴원(퇴소) 시 교육청 환불규정(제18조 제3호)에 따라 수강료를
                반환합니다.
              </p>
              <div className="overflow-hidden rounded-lg border border-white/10">
                <table className="w-full text-sm">
                  <tbody>
                    {[
                      ["총 교습시간의 1/3 경과 전", "납부한 교습비의 2/3 환불"],
                      ["총 교습시간의 1/2 경과 전", "납부한 교습비의 1/2 환불"],
                      ["총 교습시간의 1/2 경과 후", "반환하지 않음"],
                    ].map(([when, amount]) => (
                      <tr
                        key={when}
                        className="border-b border-white/5 last:border-b-0"
                      >
                        <td className="px-4 py-3 text-white/75">{when}</td>
                        <td className="px-4 py-3 text-white/90 font-medium">
                          {amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-white/65">
                <li>
                  개인 사정으로 인한 지각·결석은 수강료 반환 사유에서
                  제외됩니다.
                </li>
                <li>
                  할인을 받은 학생이 환불을 요청할 경우 할인이 취소되며,
                  할인받은 금액을 제외한 차액을 환불합니다.
                </li>
              </ul>
            </div>
          </motion.div>

          {/* 오시는 길 */}
          <motion.div {...fadeUp} className="mt-14 text-center">
            <a
              href={CAMP_INFO.phoneTel}
              className="group inline-block"
              aria-label={`홍대 본원 전화 ${CAMP_INFO.phone}`}
            >
              <p className="text-[13px] tracking-[0.3em] text-white/50 uppercase">
                홍대 본원
              </p>
              <p className="mt-2 text-4xl md:text-6xl font-black tracking-tight text-white transition-colors group-hover:text-accent">
                {CAMP_INFO.phone}
              </p>
            </a>

            <div className="mx-auto mt-8 max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <p className="flex items-center justify-center gap-2 text-sm font-medium text-white/80">
                <MapPin size={15} className="text-accent" />
                {CAMP_INFO.venueName}
              </p>
              <p className="mt-2 text-[15px] text-white/65">
                {CAMP_INFO.address}
              </p>
              <a
                href={CAMP_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
              >
                네이버 지도로 보기
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ 모바일 하단 고정 CTA ============ */}
      <MobileActionBar />
    </main>
  );
}
