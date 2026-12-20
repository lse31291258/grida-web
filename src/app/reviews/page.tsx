import type { Metadata } from "next";
import { CtaBand, PageHero, ReviewList } from "@/components/Sections";

export const metadata: Metadata = { title: "고객 후기" };

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        lines={["함께한", "고객님 이야기"]}
        lead="작업을 마친 고객님께 직접 받은 후기만 올려요."
      />
      <section className="sec" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <ReviewList />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
