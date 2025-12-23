"use client";

import { Form, Input, Button, Card, Typography, message } from "antd";
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

const { Title } = Typography;

export default function RegisterPage() {
  const router = useRouter();

  const onFinish = async (values) => {
    try {
      console.log("Register data:", values);

      // SIMULASI REGISTER (tanpa Firebase)
      message.success("Registrasi berhasil");
      router.push("/login");
    } catch (error) {
      message.error("Registrasi gagal");
    }
  };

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
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Card
          style={{
            width: 400,
            background: "rgba(20, 20, 30, 0.85)",
            backdropFilter: "blur(14px)",
            borderRadius: 18,
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
          }}
          styles={{ body: { padding: 28 } }}
        >
          <Title level={3} style={{ textAlign: "center", color: "#fff" }}>
            Create Account
          </Title>

          <p
            style={{
              textAlign: "center",
              color: "#9ca3af",
              fontSize: 13,
              marginBottom: 24,
            }}
          >
            Silakan isi data untuk membuat akun
          </p>

          <Form layout="vertical" onFinish={onFinish}>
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

            {/* EMAIL */}
            <Form.Item
              name="email"
              label={<span style={{ color: "#c7c7d1" }}>Email</span>}
              rules={[
                { required: true, message: "Email wajib diisi" },
                { type: "email", message: "Email tidak valid" },
              ]}
            >
              <Input
                prefix={<MailOutlined style={{ color: "#a78bfa" }} />}
                placeholder="email@example.com"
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
              hasFeedback
              rules={[
                { required: true, message: "Password wajib diisi" },
                { min: 8, message: "Minimal 8 karakter" },
                {
                  pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
                  message: "Harus ada huruf besar, kecil, dan angka",
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: "#a78bfa" }} />}
                placeholder="Password kuat"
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

            {/* CONFIRM PASSWORD */}
            <Form.Item
              name="confirmPassword"
              label={
                <span style={{ color: "#c7c7d1" }}>
                  Konfirmasi Password
                </span>
              }
              dependencies={["password"]}
              hasFeedback
              rules={[
                { required: true, message: "Konfirmasi password wajib" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error("Password tidak sama")
                    );
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: "#a78bfa" }} />}
                placeholder="Ulangi password"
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

            <Button
              type="primary"
              htmlType="submit"
              block
              style={{
                height: 42,
                fontWeight: 600,
                borderRadius: 10,
                background:
                  "linear-gradient(135deg, #7c3aed, #4f46e5)",
                border: "none",
              }}
            >
              Register
            </Button>
          </Form>

          <p
            style={{
              textAlign: "center",
              marginTop: 16,
              color: "#9ca3af",
            }}
          >
            Sudah punya akun?{" "}
            <a href="/login" style={{ color: "#a78bfa" }}>
              Login
            </a>
          </p>
        </Card>
      </motion.div>
    </div>
  );
}
