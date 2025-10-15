"use client";

import { useEffect, useMemo, useState } from 'react';
import { Card, Badge, Button, Form, Input, Modal, Row, Col, Tag, Typography, Space, message, Empty } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

interface Post {
	_id: string;
	title: string;
	slug: string;
	content: string;
	tags: string[];
	published: boolean;
	createdAt: string;
}

export default function DashboardPage() {
	const [posts, setPosts] = useState<Post[]>([]);
	const [loading, setLoading] = useState(false);
	const [open, setOpen] = useState(false);
	const [form] = Form.useForm();
	const [api, contextHolder] = message.useMessage();

	async function fetchPosts() {
		setLoading(true);
		try {
			const res = await fetch('/api/posts');
			const data = await res.json();
			setPosts(data.posts || []);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		fetchPosts();
	}, []);

	const total = posts.length;
	const published = useMemo(() => posts.filter(p => p.published).length, [posts]);
	const drafts = total - published;
	const latest = useMemo(() => {
		return [...posts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
	}, [posts]);

	async function onCreate(values: any) {
		try {
			const body = {
				...values,
				tags: typeof values.tags === 'string' ? values.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : [],
				published: !!values.published,
			};
			const res = await fetch('/api/posts', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(body),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.message || 'Failed to create');
			api.success('Post created');
			setOpen(false);
			form.resetFields();
			fetchPosts();
		} catch (e: any) {
			api.error(e.message);
		}
	}

	return (
		<div className="min-h-screen p-6">
			{contextHolder}

			<Space style={{ width: '100%', justifyContent: 'space-between', marginBottom: 16 }}>
				<Typography.Title level={3} style={{ margin: 0 }}>Dashboard</Typography.Title>
				<Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>New Post</Button>
			</Space>

			<Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
				<Col xs={12} md={6}>
					<Card>
						<Typography.Text type="secondary">Total Blogs</Typography.Text>
						<Typography.Title level={2} style={{ margin: 0 }}>{total}</Typography.Title>
					</Card>
				</Col>
				<Col xs={12} md={6}>
					<Card>
						<Typography.Text type="secondary">Published</Typography.Text>
						<Typography.Title level={2} style={{ margin: 0 }}>{published}</Typography.Title>
					</Card>
				</Col>
				<Col xs={12} md={6}>
					<Card>
						<Typography.Text type="secondary">Drafts</Typography.Text>
						<Typography.Title level={2} style={{ margin: 0 }}>{drafts}</Typography.Title>
					</Card>
				</Col>
				<Col xs={12} md={6}>
					<Card>
						<Typography.Text type="secondary">Current Blog</Typography.Text>
						<Typography.Title level={5} style={{ margin: 0 }}>{latest ? latest.title : '—'}</Typography.Title>
						{latest && <Typography.Paragraph style={{ marginTop: 4 }} type="secondary">{new Date(latest.createdAt).toLocaleString()}</Typography.Paragraph>}
					</Card>
				</Col>
			</Row>

			{posts.length === 0 ? (
				<Empty description="No posts yet"/>
			) : (
				<Row gutter={[16, 16]}>
					{posts.map((post) => (
						<Col key={post._id} xs={24} sm={12} lg={8}>
							<Card title={post.title} extra={post.published ? <Badge color="green" text="Published"/> : <Badge color="default" text="Draft"/>}>
								<Typography.Paragraph ellipsis={{ rows: 3 }}>{post.content}</Typography.Paragraph>
								<Space size={[4, 4]} wrap>
									{post.tags?.map((t) => (
										<Tag key={t}>{t}</Tag>
									))}
								</Space>
								<Typography.Paragraph type="secondary" style={{ marginTop: 8 }}>Created: {new Date(post.createdAt).toLocaleString()}</Typography.Paragraph>
							</Card>
						</Col>
					))}
				</Row>
			)}

			<Modal title="Create Post" open={open} onCancel={() => setOpen(false)} onOk={() => form.submit()} okText="Create">
				<Form form={form} layout="vertical" onFinish={onCreate}>
					<Form.Item name="title" label="Title" rules={[{ required: true }]}>
						<Input placeholder="My first post"/>
					</Form.Item>
					<Form.Item name="slug" label="Slug" rules={[{ required: true }]}> 
						<Input placeholder="my-first-post"/>
					</Form.Item>
					<Form.Item name="content" label="Content" rules={[{ required: true }]}>
						<Input.TextArea rows={6} placeholder="Write your post..."/>
					</Form.Item>
					<Form.Item name="tags" label="Tags (comma separated)">
						<Input placeholder="nextjs,react,blog"/>
					</Form.Item>
					<Form.Item name="published" valuePropName="checked" initialValue={true}>
						<label style={{ display: 'block', marginBottom: 8 }}>Published</label>
						<input type="checkbox"/>
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
}
