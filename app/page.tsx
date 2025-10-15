"use client";
import { Button, Typography } from "antd";
import { LogoutOutlined } from "@ant-design/icons";

export default function Home() {
  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/auth';
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[16px] row-start-2 items-center sm:items-start">
        <Typography.Title level={3}>Welcome to your blog</Typography.Title>
        <Typography.Paragraph>You're logged in. Start writing and sharing your posts!</Typography.Paragraph>
        <Button type="default" icon={<LogoutOutlined />} onClick={logout}>Logout</Button>
      </main>
    </div>
  );
}
