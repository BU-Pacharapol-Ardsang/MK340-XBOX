export const metadata = {
  title: "Plans & Benefits | NextPlay UX Workshop"
};

const plans = [
  {
    name: "NextPlay Basic",
    price: "$9.99/mo",
    description: "เหมาะกับผู้เล่นเดี่ยวที่ต้องการคลังเกมหลักในราคาคุ้มค่า",
    features: [
      "เข้าถึงคลังเกมหลักของ NextPlay",
      "เล่นได้บน PC และเว็บ",
      "ส่วนลดสมาชิกสำหรับซื้อเกม"
    ]
  },
  {
    name: "NextPlay Plus",
    price: "$14.99/mo",
    description: "เหมาะกับคนเล่นหลายอุปกรณ์และต้องการสิทธิพิเศษครบ",
    features: [
      "เล่นได้บน PC + Mobile + Cloud",
      "สิทธิพิเศษและ in-game benefits",
      "เข้าถึงคอนเทนต์ใหม่ก่อนใคร"
    ]
  }
];

const benefits = [
  "Day-one access เกมใหม่จาก NextPlay Originals",
  "Member deals และส่วนลดพิเศษรายสัปดาห์",
  "Perks เช่น cosmetic packs และ trial content",
  "Cloud gaming สำหรับเล่นต่อเนื่องข้ามอุปกรณ์"
];

export default function PlansPage() {
  return (
    <div className="stack">
      <section className="panel">
        <h1>Plans & Benefits</h1>
        <p>
          หน้าเปรียบเทียบแพ็กเพื่อช่วยตัดสินใจสมัคร พร้อม sticky CTA
          สำหรับปิดการตัดสินใจได้เร็วขึ้น
        </p>
      </section>

      <section className="panel">
        <h2>Compare Plans</h2>
        <div className="plans-grid">
          {plans.map((plan) => (
            <article key={plan.name} className="plan-card">
              <h3>{plan.name}</h3>
              <p className="plan-price">{plan.price}</p>
              <p>{plan.description}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>My Benefits (Summary)</h2>
        <ul className="benefits-list">
          {benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </section>

      <a
        className="sticky-cta button button-primary"
        href="https://example.com/nextplay-plus"
        target="_blank"
        rel="noreferrer"
      >
        Get NextPlay Plus
      </a>
    </div>
  );
}
