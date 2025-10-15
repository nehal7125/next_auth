"use client";

import { useState } from 'react';
import { Tabs, Form, Input, Button, Typography, Flex, message, Carousel } from 'antd';
import { MailOutlined, LockOutlined, UserOutlined, LoginOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AuthPage() {
	const [loading, setLoading] = useState(false);
	const [api, contextHolder] = message.useMessage();

	async function onLogin(values: any) {
		setLoading(true);
		try {
			const res = await fetch('/api/auth/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(values),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.message || 'Login failed');
			if (data.token) localStorage.setItem('token', data.token);
			api.success('Welcome back!');
			window.location.href = '/dashboard';
		} catch (e: any) {
			api.error(e.message);
		} finally {
			setLoading(false);
		}
	}

	async function onRegister(values: any) {
		setLoading(true);
		try {
			const res = await fetch('/api/auth/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(values),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.message || 'Registration failed');
			if (data.token) localStorage.setItem('token', data.token);
			api.success('Account created!');
			window.location.href = '/dashboard';
		} catch (e: any) {
			api.error(e.message);
		} finally {
			setLoading(false);
		}
	}

	const slides = [
		{ src: '/globe.svg', caption: 'Reach a global audience' },
		{ src: '/window.svg', caption: 'A clean writing experience' },
		{ src: '/file.svg', caption: 'Organize your stories' },
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
			{contextHolder}
			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, ease: 'easeOut' }}
				className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6"
			>
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.1, duration: 0.6 }}
					className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 p-8 text-white"
				>
					<Typography.Title level={2} style={{ color: 'white', marginBottom: 8 }}>
						Welcome
					</Typography.Title>
					<Typography.Paragraph style={{ color: 'rgba(255,255,255,0.75)' }}>
						Sign in to your blogging account or create a new one to start writing.
					</Typography.Paragraph>
					<Tabs
						defaultActiveKey="login"
						items={[
							{
								key: 'login',
								label: 'Login',
								children: (
									<Form layout="vertical" onFinish={onLogin} disabled={loading}>
										<Form.Item name="email" label="Email" rules={[{ required: true }, { type: 'email' }]}> 
											<Input prefix={<MailOutlined />} placeholder="you@example.com" size="large"/>
										</Form.Item>
										<Form.Item name="password" label="Password" rules={[{ required: true, min: 6 }]}>
											<Input.Password prefix={<LockOutlined />} placeholder="••••••••" size="large"/>
										</Form.Item>
										<Button type="primary" htmlType="submit" icon={<LoginOutlined />} size="large" block loading={loading}>
											Login
										</Button>
									</Form>
								),
							},
							{
								key: 'register',
								label: 'Register',
								children: (
									<Form layout="vertical" onFinish={onRegister} disabled={loading}>
										<Form.Item name="name" label="Name" rules={[{ required: true }]}> 
											<Input prefix={<UserOutlined />} placeholder="Your name" size="large"/>
										</Form.Item>
										<Form.Item name="email" label="Email" rules={[{ required: true }, { type: 'email' }]}> 
											<Input prefix={<MailOutlined />} placeholder="you@example.com" size="large"/>
										</Form.Item>
										<Form.Item name="password" label="Password" rules={[{ required: true, min: 6 }]}>
											<Input.Password prefix={<LockOutlined />} placeholder="Create a password" size="large"/>
										</Form.Item>
										<Button type="primary" htmlType="submit" icon={<UserOutlined />} size="large" block loading={loading}>
											Create account
										</Button>
									</Form>
								),
							},
						]}
					/>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.2, duration: 0.6 }}
					className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-0 text-white overflow-hidden"
				>
					<div className="p-8">
						<Typography.Title level={3} style={{ color: 'white' }}>Blog Better</Typography.Title>
						<Typography.Paragraph style={{ color: 'rgba(255,255,255,0.75)' }}>
							A clean, fast platform for your ideas. Write, share, and grow your audience.
						</Typography.Paragraph>
					</div>
					<Carousel autoplay autoplaySpeed={3000} dots className="px-8 pb-8">
						{slides.map((s) => (
							<div key={s.src}>
								<div className="h-48 md:h-64 w-full relative rounded-xl overflow-hidden border border-white/10">
									<Image src={s.src} alt={s.caption} fill className="object-contain p-6" />
								</div>
								<Typography.Paragraph style={{ marginTop: 12, color: 'rgba(255,255,255,0.85)' }}>
									{s.caption}
								</Typography.Paragraph>
							</div>
						))}
					</Carousel>
				</motion.div>
			</motion.div>
		</div>
	);
}
