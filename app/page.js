"use client";

import { Button, Typography } from "antd";
import { motion } from "framer-motion";
import Link from "next/link";

const { Title, Text } = Typography;

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top, #1a1a2e, #09090f)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        style={{
          maxWidth: 520,
          width: "100%",
          textAlign: "center",
          background: "rgba(20, 20, 30, 0.85)",
          backdropFilter: "blur(14px)",
          borderRadius: 20,
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
          padding: 40,
        }}
      >
        <Title
          level={2}
          style={{
            color: "#fff",
            marginBottom: 8,
          }}
        >
          Welcome
        </Title>

        <Text
          style={{
            color: "#9ca3af",
            fontSize: 15,
            display: "block",
            marginBottom: 32,
          }}
        >
          Silakan login atau daftar untuk melanjutkan
        </Text>

        <div
          style={{
            display: "flex",
            gap: 14,
            justifyContent: "center",
          }}
        >
          <Link href="/login">
            <Button
              size="large"
              style={{
                minWidth: 120,
                height: 44,
                borderRadius: 12,
                background: "#0b0b14",
                color: "#fff",
                border: "1px solid #2a2a40",
              }}
            >
              Login
            </Button>
          </Link>

          <Link href="/register">
            <Button
              type="primary"
              size="large"
              style={{
                minWidth: 120,
                height: 44,
                borderRadius: 12,
                fontWeight: 600,
                background:
                  "linear-gradient(135deg, #7c3aed, #4f46e5)",
                border: "none",
              }}
            >
              Register
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
