"use client";

import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

export default function Loading() {
  return (
    <div style={{
      minHeight: "60vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: 16,
    }}>
      <Spin indicator={<LoadingOutlined style={{ fontSize: 32 }} spin />} />
      <span style={{ color: "#94a3b8", fontSize: 13, fontWeight: 500 }}>Loading...</span>
    </div>
  );
}
