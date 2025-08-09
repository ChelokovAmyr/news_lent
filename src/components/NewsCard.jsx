import React from 'react';
import { Card, Tag, Space, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const NewsCard = ({ title, body, tags, reactions }) => {
    // Handle cases where reactions might be undefined or in different formats
    const reactionsCount = typeof reactions === 'number'
        ? reactions
        : reactions?.likes || 0;

    return (
        <Card style={{ marginBottom: 16 }}>
            <Title level={4}>{title}</Title>
            <Paragraph
                ellipsis={{ rows: 3, expandable: true }}
                style={{ marginBottom: 12 }}
            >
                {body}
            </Paragraph>
            <Space size={[0, 8]} wrap>
                {tags.map((tag, index) => (
                    <Tag key={index} color="blue">{tag}</Tag>
                ))}
            </Space>
            <div style={{ marginTop: 12 }}>
                <span>👍 {reactionsCount}</span>
            </div>
        </Card>
    );
};

export default NewsCard;