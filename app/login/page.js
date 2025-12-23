"use client";

import { Form, Input, Button, Card, Typography, message } from "antd";
import {
  UserOutlined,
  LockOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const { Title } = Typography;

export default function LoginPage() {
  const router = useRouter();
  const [form] = Form.useForm();

  // ===== LOGIN (SIMULASI USERNAME) =====
  const onFinish = async (values) => {
    try {
      console.log("Login data:", values);

      // Simulasi validasi username & password
      message.success("Login berhasil");
      router.push("/home");
    } catch (error) {
      message.error("Username atau password salah");
    }
  };

  // ===== RESET PASSWORD (SIMULASI) =====
  const onResetPassword = () => {
    const username = form.getFieldValue("username");

    if (!username) {
      message.warning("Masukkan username terlebih dahulu");
      return;
    }

    message.success(
      `Permintaan reset password untuk ${username} berhasil dikirim`
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #1a1a2e, #09090f)",
        padding: 24,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Card
          style={{
            width: 380,
            background: "rgba(20, 20, 30, 0.85)",
            backdropFilter: "blur(14px)",
            borderRadius: 18,
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
          }}
        >
          <Title
            level={3}
            style={{ color: "#fff", textAlign: "center", marginBottom: 0 }}
          >
            Login
          </Title>

          <p
            style={{
              textAlign: "center",
              color: "#9ca3af",
              fontSize: 13,
              marginBottom: 24,
            }}
          >
            Login menggunakan username
          </p>

          <Form form={form} layout="vertical" onFinish={onFinish}>
            {/* USERNAME */}
            <Form.Item
              name="username"
              label={<span style={{ color: "#c7c7d1" }}>Username</span>}
              rules={[
                { required: true, message: "Username wajib diisi" },
                { min: 3, message: "Minimal 3 karakter" },
                {
                  pattern: /^[a-zA-Z0-9_]+$/,
                  message: "Tanpa spasi & simbol",
                },
              ]}
            >
              <Input
                prefix={<UserOutlined style={{ color: "#a78bfa" }} />}
                placeholder="username"
                style={{
                  backgroundColor: "#0b0b14",
                  borderColor: "#2a2a40",
                  color: "#fff",
                }}
              />
            </Form.Item>

            {/* PASSWORD */}
            <Form.Item
              name="password"
              label={<span style={{ color: "#c7c7d1" }}>Password</span>}
              rules={[
                { required: true, message: "Password wajib diisi" },
                { min: 6, message: "Password minimal 6 karakter" },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: "#a78bfa" }} />}
                placeholder="Masukkan password"
                iconRender={(visible) =>
                  visible ? (
                    <EyeOutlined style={{ color: "#a78bfa" }} />
                  ) : (
                    <EyeInvisibleOutlined style={{ color: "#a78bfa" }} />
                  )
                }
                style={{
                  backgroundColor: "#0b0b14",
                  borderColor: "#2a2a40",
                  color: "#fff",
                }}
              />
            </Form.Item>

            {/* RESET PASSWORD */}
            <div style={{ textAlign: "right", marginBottom: 16 }}>
              <span
                onClick={onResetPassword}
                style={{
                  color: "#a78bfa",
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                Lupa password?
              </span>
            </div>

            <Button
              type="primary"
              htmlType="submit"
              block
              style={{
                height: 42,
                fontWeight: 600,
                borderRadius: 10,
                background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                border: "none",
              }}
            >
              Login
            </Button>
          </Form>

          <p style={{ textAlign: "center", marginTop: 16, color: "#9ca3af" }}>
            Belum punya akun?{" "}
            <a href="/register" style={{ color: "#a78bfa" }}>
              Register
            </a>
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
