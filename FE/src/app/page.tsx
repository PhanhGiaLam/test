"use client";

import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./page.css";

interface Kol {
  kolID: number;
  userProfileID: number;
  language: string;
  education: string;
  expectedSalary: number;
  expectedSalaryEnable: boolean;
  channelSettingTypeID: number;
  iDFrontURL: string;
  iDBackURL: string;
  portraitURL: string;
  rewardID: number;
  paymentMethodID: number;
  testimonialsID: number;
  verificationStatus: boolean;
  enabled: boolean;
  activeDate: string;
  active: boolean;
  createdBy: string;
  createdDate: string;
  modifiedBy: string;
  modifiedDate: string;
  isRemove: boolean;
  isOnBoarding: boolean;
  code: string;
  portraitRightURL: string;
  portraitLeftURL: string;
  livenessStatus: boolean;
}

const Page = () => {
  const [kols, setKols] = useState<Kol[]>([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    axios
      .get("http://localhost:8081/kols")
      .then((res) => {
        const data = res.data.kol ?? res.data.KOL ?? [];
        if (Array.isArray(data)) {
          setKols(data);
        }
      })
      .catch((err) => console.error("Lỗi khi gọi API:", err))
      .finally(() => setLoading(false));
  }, []);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      if (containerRef.current) {
        containerRef.current.scrollBy({
          left: 250,
          behavior: "smooth",
        });

        // Nếu đã cuộn đến cuối → quay lại đầu
        if (
          containerRef.current.scrollLeft + containerRef.current.clientWidth >=
          containerRef.current.scrollWidth - 5
        ) {
          containerRef.current.scrollTo({ left: 0, behavior: "smooth" });
        }
      }
    }, 3000); // 3 giây tự cuộn

    return () => clearInterval(interval);
  }, []);

  const scrollLeft = () => {
    containerRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    containerRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  if (loading) {
    return <h2 className="loading-text">Đang tải dữ liệu...</h2>;
  }

  return (
    <>
      <h1 className="header">Danh sách KOL</h1>

      <div className="scroll-buttons">
        <button onClick={scrollLeft}>⬅ Cuộn trái</button>
        <button onClick={scrollRight}>Cuộn phải ➡</button>
      </div>

      <div className="kol-container" ref={containerRef}>
        {kols.length > 0 ? (
          kols.map((kol) => (
            <div className="kol-card" key={kol.kolID}>
              <img
                src={
                  kol.portraitURL ||
                  "https://via.placeholder.com/200x150?text=No+Image"
                }
                alt={kol.code}
                className="kol-image"
              />
              <h3>{kol.code}</h3>
              <p>Ngôn ngữ: {kol.language}</p>
              <p>Học vấn: {kol.education}</p>
              <p>
                Lương kỳ vọng: {kol.expectedSalary.toLocaleString()} VND
              </p>
            </div>
          ))
        ) : (
          <p className="no-data">Không có dữ liệu KOL</p>
        )}
      </div>
    </>
  );
};

export default Page;
