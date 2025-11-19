"use client";

import { Typography } from "antd";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import cashierClose from '../../public/assets/cashierClose.png';
import cashierClose2 from '../../public/assets/cashierClose2.png';
import cashierClose3 from '../../public/assets/cashierClose3.png';
import cashierOpen from '../../public/assets/cashierOpen.png';
import cashierReconcile from '../../public/assets/cashierReconcile.png';
import cashierReconcile2 from '../../public/assets/cashierReconcile2.png';
import customerBasic from '../../public/assets/customerBasic.png';
import customerContact from '../../public/assets/customerContact.png';
import customerContract from '../../public/assets/customerContract.png';
import customerList from '../../public/assets/customerList.png';
import customerPayment from '../../public/assets/customerPayment.png';
import delgvvriinHyanalt2 from '../../public/assets/delgvvriinHyanalt2.png';
import favoriteProduct from '../../public/assets/favoriteProduct.png';
import favoriteProductAddCategory from '../../public/assets/favoriteProductAddCategory.png';
import favoriteProductAddProduct from '../../public/assets/favoriteProductAddProduct.png';
import favoriteProductList from '../../public/assets/favoriteProductList.png';
import hr from '../../public/assets/hr.png';
import hr2 from '../../public/assets/hr2.png';
import hr3 from '../../public/assets/hr3.png';
import hr4 from '../../public/assets/hr4.png';
import hr5 from '../../public/assets/hr5.png';
import hr6 from '../../public/assets/hr6.png';
import hr7 from '../../public/assets/hr7.png';
import journey2 from '../../public/assets/journey2.png';
import logo from '../../public/assets/logo.jpg';
import notif1 from '../../public/assets/notification4.png';
import notif2 from '../../public/assets/notification5.png';
import notif3 from '../../public/assets/notification6.png';
import posList from '../../public/assets/posList.png';
import poslListAction from '../../public/assets/poslListAction.png';
import priceChange1 from '../../public/assets/priceChange1.png';
import priceChange2 from '../../public/assets/priceChange2.png';
import priceChangeBulk from '../../public/assets/priceChangeBulk.png';
import priceChangeBulk2 from '../../public/assets/priceChangeBulk2.png';
import priceChangeBulk3 from '../../public/assets/priceChangeBulk3.png';
import priceChangeBulk4 from '../../public/assets/priceChangeBulk4.png';
import reason1 from '../../public/assets/reason1.png';
import reason2 from '../../public/assets/reason2.png';
import reason3 from '../../public/assets/reason3.png';
import reason4 from '../../public/assets/reason4.png';
import reason5 from '../../public/assets/reason5.png';
import rms from '../../public/assets/rms.png';
import sabeBoxDeposit from '../../public/assets/sabeBoxDeposit.png';
import safeBox from '../../public/assets/safeBox.png';
import safeBoxDeposit2 from '../../public/assets/safeBoxDeposit2.png';
import safeBoxWithdraw from '../../public/assets/safeBoxWithdraw.png';
import safeBoxWithdraw2 from '../../public/assets/safeBoxWithdraw2.png';
import saleReport from '../../public/assets/saleReport.png';
import saleReport2 from '../../public/assets/saleReport2.png';
import supplierBasics from '../../public/assets/supplierBasics.png';
import supplierContact from '../../public/assets/supplierContact.png';
import supplierContractAgent from '../../public/assets/supplierContractAgent.png';
import supplierContractGondola from '../../public/assets/supplierContractGondola.png';
import supplierContractList from '../../public/assets/supplierContractList.png';
import supplierDetail1 from '../../public/assets/supplierDetail1.png';
import supplierDetail2 from '../../public/assets/supplierDetail2.png';
import supplierDetail3 from '../../public/assets/supplierDetail3.png';
import supplierDetail4 from '../../public/assets/supplierDetail4.png';
import supplierPayment from '../../public/assets/supplierPayment.png';

const { Title, Text } = Typography;

const SECTIONS = ["home", "begin", "hr", "rms", 'conclusion', "reason", "future", "outro"] as const;
type SectionId = typeof SECTIONS[number];

const HR_IMAGES = [
  { label: "Анкет дэлгэрэнгүй", img: hr2 },
  { label: "Ажилтнуудын мэдээлэл", img: hr3 },
  { label: "Бүтэц төлөвлөлт", img: hr4 },
  { label: "Ажил горилогчийн жагсаалт", img: hr5 },
  { label: "Ажил горилогчийн анкет", img: hr6 },
  { label: "Бүтэц төлөвлөлт карт", img: hr7 },
];

const NOTIFICATION_IMAGES = [
  { label: "Notification 1", img: notif1 },
  { label: "Notification 2", img: notif2 },
  { label: "Notification 3", img: notif3 },
];

const CASHIER_LOGIC = [
  { label: "Кассын нээлт", img: cashierOpen },
  { label: "Кассын хаалт", img: cashierClose },
  { label: "дэлгүүр хаах", img: cashierClose2 },
  { label: "Зөрүү шийдвэрлэлт", img: cashierClose3 },
  { label: "Нэгтгэл", img: cashierReconcile },
  { label: "Нэгтгэл хэвлэх хуудас", img: cashierReconcile2 },
];

const SAFEBOX_IMAGES = [
  { label: "Сейфний мөнгөний бүртгэлийн хуудас", img: safeBox },
  { label: "Орлого бүртгэх", img: sabeBoxDeposit },
  { label: "Орлого бүртгэх анхааруулга", img: safeBoxDeposit2 },
  { label: "Зарлаг бүртгэх", img: safeBoxWithdraw },
  { label: "Зарлаг бүртгэх анхааруулга", img: safeBoxWithdraw2 },
];

const CUSTOMER_IMAGES = [
  { label: "харилцагчийн үндсэн мэдээллийн хэсэг", img: customerBasic },
  { label: "харилцагчийн хаяг болон холбоо барих хүний мэдээлэл", img: customerContact },
  { label: "харилцагчийн гэрээ бүртгэх мэдээлэл", img: customerContract },
  { label: "харилцагчийн төлбөрийн мэдээлэл", img: customerPayment },
  { label: "харилцагчийн жагсаалт", img: customerList },
];

const SUPPLIER_IMAGES = [
  { label: "Нийлүүлэгч бүртгэх үндсэн мэдээллийн хэсэг", img: supplierBasics },
  { label: "Нийлүүлэгчийн хаяг болон холбоо барих хүний мэдээлэл", img: supplierContact },
  { label: "Нийлүүлэгчийн гэрээ бүртгэл гондола", img: supplierContractGondola },
  { label: "Нийлүүлэгчийн гэрээнд бараа бүртгэх", img: supplierContractAgent },
  { label: "Нийлүүлэгчийн төлбөрийн мэдээлэл", img: supplierPayment },
  { label: "Нийлүүлэгчийн гэрээний жагсаалт", img: supplierContractList },
  { label: "Нийлүүлэгчийн дэлгэрэнгүй үндсэн мэдээлэл", img: supplierDetail1 },
  { label: "Нийлүүлэгчийн дэлгэрэнгүй холбоо барих мэдээлэл", img: supplierDetail2 },
  { label: "Нийлүүлэгчийн дэлгэрэнгүй гэрээний хүснэгт", img: supplierDetail3 },
  { label: "Нийлүүлэгчийн дэлгэрэнгүй гэрээ бүртгэх", img: supplierDetail4 },

];

const DELGVVR_IMAGES = [
  { label: "Дэлгүүрийн хяналтын хуудас", img: delgvvriinHyanalt2 },
];

const FAVORITE_PRODUCT_IMAGES = [
  { label: "Салбарын дэлгэрэнгүй хэсэгт дуртай бараа харуулах хэсэг шинээр хийсэн.", img: favoriteProduct },
  { label: "Бараа нэмэх хэсэг", img: favoriteProductAddProduct },
  { label: "Багц нэмэх хэсэг", img: favoriteProductAddCategory },
  { label: "Барааны жагсаалт", img: favoriteProductList },
];

const POS_IMAGES = [
  { label: "Посын жагсаалтад үзэх гэдэг button нэмж оруулсанаар тухайн ПОС-ийн борлуулалтын дэлгэрэнгүй мэдээлэл харагддаг болсон.", img: posList },
  { label: "Үүнийг dev design аар шийдсэн.", img: poslListAction },
];

const PRICE_CHANGE_IMAGES = [
  { label: "Үнэ өөрчлөлт 1", img: priceChange1 },
  { label: "Үнэ өөрчлөлт хүснэгт", img: priceChange2 },
  { label: "price bulk change 1", img: priceChangeBulk },
  { label: "price bulk change 2", img: priceChangeBulk2 },
  { label: "price bulk change 3", img: priceChangeBulk3 },
  { label: "price bulk change 4", img: priceChangeBulk4 },
];

const SALE_REPORT_IMAGES = [
  { label: "Хямдрал урамшуулалын тайлан хүснэгт", img: saleReport },
  { label: "Хямдрал урамшуулалын тайлан график", img: saleReport2 },
];

const REASON_IMAGES = [
  { label: "Суралцах дараагийн газраа олсон мэт санагдаж байна", img: reason1 },
  { label: "Байгууллагын дотоодын тааламжтай уур амьсгал", img: reason2 },
  { label: "Нэг үеийн залуустайгаа ажиллахад тааламжтай санагдсан. ", img: reason3 },
  { label: "Байгууллагын цар хүрээнд таарсан тэмцээнд уралдаан", img: reason4 },
  { label: "Байгууллага дотроо дуучидтай болохоор ажил дээрээ үнэгүй амьд тоглолт үздэг", img: reason5 },
];
const LABELS: Record<SectionId, string> = {
  home: "Нүүр",
  begin: "Эхлэл",
  hr: "HR",
  rms: "RMS",
  conclusion: "Дүгнэлт",
  reason: "Шалтгаан",
  future: "Цаашид",
  outro: "Outro",
};

function useScrollSpy(ids: string[], offset = 120) {
  const [activeId, setActiveId] = useState<string>(ids[0]);
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id);
          });
        },
        {
          root: null,
          rootMargin: `-${offset}px 0px -50% 0px`,
          threshold: [0, 0.1, 0.3, 0.5],
        }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids, offset]);
  return activeId;
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const height = doc.scrollHeight - doc.clientHeight;
      const pct = height ? (doc.scrollTop / height) * 100 : 0;
      setProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}

const BrutalNav = ({ active, onJump }: { active: SectionId; onJump: (id: SectionId) => void }) => {
  const [open, setOpen] = useState(false);
  const progress = useScrollProgress();
  return (
    <>
      <div className="fixed top-0 inset-x-0 z-70 h-1 bg-[#0b0d0f]">
        <div
          className="h-full border-b-4 border-yellow-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <nav className="fixed left-1/2 -translate-x-1/2 top-4 z-80 w-[min(1200px,94vw)]">
        <div className="border-4 border-white/10 bg-[#0b0d0f]/90 text-white rounded-xl shadow-[8px_8px_0_0_#000]">
          <div className="flex items-center justify-between px-4 sm:px-6 py-3">
            <div className="font-black tracking-wide uppercase text-lg">
              <span className="px-2 py-1 bg-yellow-300 text-black border-2 border-black shadow-[4px_4px_0_#000]">Blueprint</span>
              <span className="ml-3 text-white/70">Тайлан</span>
            </div>

            {/* Desktop */}
            <ul className="hidden md:flex items-center gap-2">
              {SECTIONS.map((id) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <button
                      onClick={() => onJump(id)}
                      className={[
                        "px-4 py-2 border-2 rounded-md font-semibold uppercase text-xs tracking-wider transition-all",
                        "shadow-[4px_4px_0_#000]",
                        isActive
                          ? "bg-yellow-300 text-black border-black"
                          : "bg-[#121418] text-white border-white/20 hover:-translate-y-0.5 hover:bg-white/10",
                      ].join(" ")}
                    >
                      {LABELS[id]}
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Mobile */}
            <button
              className="md:hidden p-2 border-2 border-white/20 rounded-md shadow-[4px_4px_0_#000]"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {open && (
            <div className="md:hidden border-t-4 border-white/10 px-3 py-3">
              <ul className="grid grid-cols-2 gap-2">
                {SECTIONS.map((id) => {
                  const isActive = active === id;
                  return (
                    <li key={id}>
                      <button
                        onClick={() => {
                          onJump(id);
                          setOpen(false);
                        }}
                        className={[
                          "w-full px-4 py-2 border-2 rounded-md font-semibold uppercase text-xs tracking-wider shadow-[4px_4px_0_#000]",
                          isActive
                            ? "bg-yellow-300 text-black border-black"
                            : "bg-[#121418] text-white border-white/20",
                        ].join(" ")}
                      >
                        {LABELS[id]}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

const Section = ({ id, children }: { id: SectionId; children: React.ReactNode }) => {
  return (
    <section id={id} className="relative min-h-screen w-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[#0b0d0f]" />
      <svg className="absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden>
        <defs>
          <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="relative w-[min(1100px,92vw)] flex justify-center items-center">
        <div className="mt-6 text-white/80 leading-relaxed">{children}</div>
      </div>
    </section>
  );
};

type Img = { img: any; label: string };

interface ImageGalleryProps {
  images: Img[];
  chip?: string;
}

export function ImageGallery({ images, chip }: ImageGalleryProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const onOpen = useCallback((idx: number) => {
    setActive(idx);
    setOpen(true);
  }, []);
  const onClose = useCallback(() => {
    setOpen(false);
    setActive(null);
  }, []);
  const onPrev = useCallback(() => {
    setActive((p) => (p === null ? 0 : (p - 1 + images.length) % images.length));
  }, [images.length]);
  const onNext = useCallback(() => {
    setActive((p) => (p === null ? 0 : (p + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (!open) return;
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [open, onClose, onPrev, onNext]);

  return (
    <>
      {/* 📸 TOM GRID DESIGN */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
        {images.map((item, idx) => (
          <motion.button
            key={idx}
            onClick={() => onOpen(idx)}
            className="group mb-6 w-full break-inside-avoid rounded-2xl overflow-hidden relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (idx % 12) * 0.04 }}
          >
            {/* image */}
            <div className="relative w-full">
              <Image
                src={item.img}
                alt={item.label}
                className="
                  w-full 
                  h-auto 
                  object-cover 
                  transition-transform duration-500 
                  group-hover:scale-[1.05]
                  "
                width={1800}
                height={1200}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority
              />

              {/* gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-90 pointer-events-none" />

              {/* caption */}
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-zinc-100/95 text-lg font-semibold drop-shadow-md">
                  {item.label}
                </p>
              </div>

              {/* floating chip */}
              {chip && (
                <span className="absolute top-3 right-3 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold text-zinc-900 shadow">
                  {chip}
                </span>
              )}
            </div>
          </motion.button>
        ))}
      </div>

      {/* 🔍 LIGHTBOX */}
      <AnimatePresence>
        {open && active !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            {/* Buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/90 text-zinc-900 hover:bg-white shadow z-10"
            >
              <X size={22} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 hover:bg-white shadow z-10"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 hover:bg-white shadow z-10"
            >
              <ChevronRight size={24} />
            </button>

            {/* Image */}
            <div
              className="flex flex-col items-center justify-center w-full max-w-[90vw] max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="relative flex flex-col items-center"
              >
                <Image
                  src={images[active].img}
                  alt={images[active].label}
                  className="rounded-2xl object-contain w-auto h-auto max-h-[85vh] shadow-2xl"
                  width={1600}
                  height={1000}
                  priority
                />
                <p className="mt-4 text-center text-zinc-100 text-lg font-medium max-w-3xl">
                  {images[active].label}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


export default function Page() {
  const activeId = useScrollSpy(SECTIONS as unknown as string[], 140) as SectionId;

  const [hover, setHover] = useState(false);

  const onJump = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  const rmsRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!rmsRef.current) return;
      const rect = rmsRef.current.getBoundingClientRect();
      const offset = window.scrollY + rect.top;
      setScrollY(window.scrollY - offset);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <div className="relative min-h-screen bg-[#0b0d0f] text-white overflow-x-hidden">
      <BrutalNav active={activeId} onJump={onJump} />

      <Section id="home">
        <div className="flex flex-col items-center justify-center py-12 space-y-6">

          <div className="flex items-center w-full">
            <p className="px-4 text-4xl whitespace-nowrap">Туршилтын хугацааны тайлан</p>
            <div className="flex-1 border-t border-2 border-gray-500"></div>
          </div>

          <Image src={logo} alt="Logo" width={1000} height={1000} className="py-6" />

          <div className="flex items-center w-full justify-end">
            <div className="flex-1 border-t border-2 border-gray-500"></div>
            <p className="px-4 text-4xl text-end whitespace-nowrap">Б.Тэмүүгэн / {new Date().toLocaleDateString()}</p>
          </div>
        </div>
      </Section>

      <Section id="begin">
        <div className="flex flex-col items-center justify-center py-24 px-6 w-screen overflow-hidden relative">
          {/* Decorative background */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div className="w-full h-full bg-gradient-to-br from-yellow-100/10 via-yellow-300/5 to-zinc-900/80" />
          </div>

          {/* Title */}
          <p className="text-3xl font-bold mb-8 text-yellow-300 z-10 drop-shadow-lg">
            Үүгээр би өөрийн 3 сарын аяллын тэмдэглэлийг эхлүүлж байна.
          </p>

          {/* Profile Card */}
          <div className="bg-zinc-900/80 rounded-2xl shadow-xl border-2 border-yellow-300 px-8 py-8 mb-10 flex flex-col items-start gap-4 z-10 w-full max-w-xl">
            <ul className="text-lg space-y-2 w-full">
              <li><span className="font-semibold text-yellow-200">Овог:</span> Балжин</li>
              <li><span className="font-semibold text-yellow-200">Нэр:</span> Тэмүүгэн</li>
              <li><span className="font-semibold text-yellow-200">Нас:</span> 23</li>
              <li><span className="font-semibold text-yellow-200">Мэргэжил:</span> Программ хангамжийн инженер</li>
              <li><span className="font-semibold text-yellow-200">Албан тушаал:</span> Front-end хөгжүүлэгч</li>
            </ul>
          </div>
          <div className="flex gap-6 pt-2">
            <Image src={hr} alt="HR" width={800} height={60} className="rounded-lg shadow-md bg-zinc-800/60" />
            <Image src={rms} alt="RMS" width={800} height={60} className="rounded-lg shadow-md bg-zinc-800/60" />
          </div>

          {/* Journey Animation */}
          <div className="relative w-full h-[250px] overflow-hidden">
            <div className="absolute bottom-0 animate-walk">
              <motion.div
                initial={{ x: -80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 10, ease: "easeOut" }} >
                <Image
                  src={journey2}
                  alt="walking boy"
                  width={200}
                  height={200}
                  className="animate-step select-none pointer-events-none"
                />
              </motion.div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full border-t border-2 border-yellow-300 mt-4 z-10"></div>
        </div>
      </Section>

      <Section id="hr">
        <div className="px-4 sm:px-6 lg:px-8 py-10">
          <h3 className="text-2xl font-bold tracking-tight text-zinc-100 mb-6">
            HR системийн танилцуулга
          </h3>
          <ImageGallery images={HR_IMAGES} chip="HR" />
        </div>
      </Section>

      <Section id="rms">
        <div className="px-4 sm:px-6 lg:px-8 py-10 space-y-16">
          <h3 className="text-2xl font-bold tracking-tight text-zinc-100 mb-6">
            RMS системийн танилцуулга
          </h3>

          <motion.div
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -200 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3 className="text-xl font-semibold text-yellow-300 mb-4">Посын жагсаалт</h3>
            <ImageGallery images={POS_IMAGES} chip="RMS" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -200 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3 className="text-xl font-semibold text-yellow-300 mb-4">Мэдэгдэп</h3>
            <ImageGallery images={NOTIFICATION_IMAGES} chip="RMS" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -200 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold text-yellow-300 mb-4">Дуртай барааны бүртгэл</h3>
            <ImageGallery images={FAVORITE_PRODUCT_IMAGES} chip="RMS" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -200 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-yellow-300 mb-4">Хямдрал урамшуулалын тайлан</h3>
            <ImageGallery images={SALE_REPORT_IMAGES} chip="RMS" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -200 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold text-yellow-300 mb-4">Дэлгүүрийн хяналт</h3>
            <ImageGallery images={DELGVVR_IMAGES} chip="RMS" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -200 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-yellow-300 mb-4">Нийлүүлэгчийн бүртгэл</h3>
            <ImageGallery images={SUPPLIER_IMAGES} chip="RMS" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -200 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold text-yellow-300 mb-4">Салбарын бэлэн мөнгөний бүртгэл</h3>
            <ImageGallery images={CASHIER_LOGIC} chip="RMS" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -200 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-yellow-300 mb-4">Харилцагчийн бүртгэл</h3>
            <ImageGallery images={CUSTOMER_IMAGES} chip="RMS" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -200 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <h3 className="text-xl font-semibold text-yellow-300 mb-4">Үнэ өөрчлөлт</h3>
            <ImageGallery images={PRICE_CHANGE_IMAGES} chip="RMS" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 200 }}
            whileInView={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -200 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold text-yellow-300 mb-4">Сейфний бүртгэл</h3>
            <ImageGallery images={SAFEBOX_IMAGES} chip="RMS" />
          </motion.div>
        </div>
      </Section>

      <Section id="conclusion">
        <div className="px-4 sm:px-6 lg:px-8 py-10 max-w-4xl mx-auto">
          <motion.h3
            className="text-4xl font-bold tracking-tight text-zinc-100 mb-12 text-center"
            initial={{ y: -30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            Дүгнэлт
          </motion.h3>

          <motion.div
            className="bg-zinc-900/60 backdrop-blur-sm border-2 border-yellow-300/30 rounded-3xl p-8 shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-xl text-zinc-200 mb-8 font-medium">
              Өнгөрсөн 3 сарын хугацаанд нийт:
            </p>

            <ul className="space-y-5">
              {[
                { text: "1 sprint амжилттай дуусгаж" },
                { text: "BO - 12 бүрэлдэхүүн хэсэгтэй ажиллаж" },
                { text: "2 томоохонкодыг component-д хувааж" },
                { text: "138 PR үүсгэж" },
                { text: "6 хуудас шинээр үүсгэсэн байна" },
              ].map((item, idx) => (
                <motion.li
                  key={idx}
                  className="flex items-center gap-4 text-lg text-zinc-100 bg-zinc-800/40 rounded-xl p-4 border border-yellow-300/10"
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                  whileHover={{ x: 10, borderColor: "rgba(253, 224, 71, 0.3)" }}
                >

                  <span>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Section>

      <Section id="reason">
        {(() => {
          const CARD_W = 370;
          const CARD_H = 420;
          const containerRef = useRef<HTMLDivElement>(null);
          const [size, setSize] = useState({ w: 0, h: 0 });
          const [mounted, setMounted] = useState(false);

          useEffect(() => {
            setMounted(true);
            const measure = () => {
              if (!containerRef.current) return;
              const rect = containerRef.current.getBoundingClientRect();
              setSize({ w: rect.width, h: rect.height });
            };
            measure();
            window.addEventListener("resize", measure);
            return () => window.removeEventListener("resize", measure);
          }, []);

          const positions = useMemo(() => {
            if (!size.w || !size.h) return REASON_IMAGES.map(() => ({ left: 0, top: 0 }));
            const maxX = Math.max(0, size.w - CARD_W);
            const maxY = Math.max(0, size.h - CARD_H);
            return REASON_IMAGES.map((_, i) => ({
              left: Math.random() * maxX,
              top: Math.random() * maxY,
            }));

          }, [size.w, size.h]);

          return (
            <div
              ref={containerRef}
              className="relative w-screen h-screen overflow-hidden"
            >
              {mounted &&
                REASON_IMAGES.map((item, index) => (
                  <motion.div
                    key={index}
                    drag
                    dragConstraints={containerRef}
                    dragElastic={0.2}
                    dragMomentum={true}
                    dragTransition={{
                      bounceStiffness: 300,
                      bounceDamping: 20,
                      power: 0.3,
                      timeConstant: 200
                    }}
                    initial={{ x: 0, y: 0, scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileDrag={{ scale: 1.08, cursor: "grabbing" }}
                    transition={{ duration: 0.25 }}
                    style={{
                      position: "absolute",
                      left: positions[index].left,
                      top: positions[index].top,
                      width: CARD_W,
                      height: CARD_H,
                      cursor: "grab",
                    }}
                    className="bg-zinc-900/90 border-2 border-yellow-300 rounded-lg p-4 shadow-xl"
                  >
                    <Image
                      src={item.img}
                      alt={item.label}
                      width={CARD_W}
                      height={CARD_H - 70}
                      className="object-contain w-full h-[calc(100%-40px)] rounded-lg pointer-events-none"
                    />
                    <p className="mt-2 text-yellow-300 text-sm font-semibold text-center">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
            </div>
          );
        })()}
      </Section>


      <Section id="future">
        <div className="relative w-full min-h-screen flex items-center justify-center px-6">
          {/* Background layers with parallax */}
          {/* <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-zinc-900/20"
            initial={{ opacity: 0, scale: 1.2 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1.5 }}
          /> */}

          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-yellow-300/10 rounded-full blur-3xl"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />

          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
          />

          {/* Content with parallax layers */}
          <div className="relative z-10 max-w-4xl">
            <motion.h3
              className="text-4xl font-bold tracking-tight text-zinc-100 mb-8 text-center"
              initial={{ y: -50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Цаашдын төлөвлөгөө
            </motion.h3>

            <motion.div
              className="space-y-6 text-lg leading-relaxed"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                className="bg-zinc-900/60 backdrop-blur-sm border border-yellow-300/20 rounded-2xl p-6 shadow-xl"
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.02, borderColor: "rgba(253, 224, 71, 0.5)" }}
              >
                <p className="text-zinc-100">
                  Байгууллагаас өгөгдсөн даалгаврыг цаг тухайд чанартай гүйцэтгэх. Шууд практик дээр ажиллах нь миний ур чадварыг сайжруулж, мэргэжлийн түвшинд хүрэхэд тусална гэж бодож байгаа.
                </p>
              </motion.div>

              <motion.div
                className="bg-zinc-900/60 backdrop-blur-sm border border-purple-300/20 rounded-2xl p-6 shadow-xl"
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                whileHover={{ scale: 1.02, borderColor: "rgba(216, 180, 254, 0.5)" }}
              >
                <p className="text-zinc-100">
                  Хувьдаа жижиг төсөл эхлүүлж <span className="text-yellow-300 font-semibold">NestJS, PostgreSQL, Prisma, Docker, GraphQL</span> зэрэг хэрэгслүүдийг ашиглаж байгаа. Энэ цаашдаа backend-тэйгээ ойлголцож ажлыг илүү чанартай гүйцэтгэхэд тусална гэж бодож байна.
                  <span className="text-zinc-400 text-sm italic"> (гэхдээ мэдэж байх хэрэгцээнд)</span>
                </p>
              </motion.div>

              <motion.div
                className="bg-zinc-900/60 backdrop-blur-sm border border-blue-300/20 rounded-2xl p-6 shadow-xl"
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                whileHover={{ scale: 1.02, borderColor: "rgba(147, 197, 253, 0.5)" }}
              >
                <p className="text-zinc-100">
                  Front-end ертөнцийг бүтэн базах хүсэлтэй болсон тул өөрт зориулсан <span className="text-blue-300 font-semibold">road map</span> гаргасан. Одоо ашиглаж байгаа зүйлс дээр <span className="text-purple-300 font-semibold">Flutter</span>-ийг нэмэх, мөн <span className="text-pink-300 font-semibold">3D animation</span>-тай ажиллах төлөвлөгөөтэй.
                </p>
              </motion.div>
            </motion.div>

            {/* Floating tech stack badges */}
            <motion.div
              className="flex flex-wrap gap-3 justify-center mt-10"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              {['NestJS', 'PostgreSQL', 'Prisma', 'Docker', 'GraphQL', 'Flutter', '3D Animation'].map((tech, idx) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 bg-yellow-300/10 border border-yellow-300/30 rounded-full text-yellow-300 text-sm font-semibold backdrop-blur-sm"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 1 + idx * 0.1, type: "spring" }}
                  whileHover={{ scale: 1.1, borderColor: "rgba(253, 224, 71, 0.8)" }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>

      <section
        id="outro"
        className="relative flex flex-col h-screen items-center justify-center h-[80vh] text-center overflow-hidden bg-gradient-to-br from-zinc-900 via-black to-zinc-800"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)]" />

        <div className="absolute inset-0 pointer-events-none"></div>

        <motion.div
          initial={{ rotateX: 25, opacity: 0, scale: 0.9, y: 50 }}
          animate={{ rotateX: 0, opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="perspective-1000 relative z-10"
        >
          <motion.h1
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            animate={{
              rotateY: hover ? 10 : 0,
              scale: hover ? 1.05 : 1,
              textShadow: hover
                ? "0px 0px 40px rgba(255,255,255,0.6)"
                : "0px 0px 10px rgba(255,255,255,0.2)",
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-lg"
          >
            Анхаарал хандуулсанд баярлалаа!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-6 text-lg md:text-2xl text-zinc-300"
          >
            Хэрэв танд асуулт байвал — би бэлэн байна.
          </motion.p>


          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8, scale: [1, 1.2, 1] }}
            transition={{
              repeat: Infinity,
              duration: 6,
              ease: "easeInOut",
            }}
            className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-3xl bg-gradient-to-r from-purple-600/30 via-pink-500/30 to-blue-500/30"
          />
        </motion.div>
      </section>
    </div>
  );
}
