import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNews } from '../store/newsSlice';
import NewsCard from './NewsCard';
import { Spin, Alert } from 'antd';

const NewsFeed = () => {
    const dispatch = useDispatch();
    const { news, status, error, hasMore } = useSelector((state) => state.news);
    const observerRef = useRef();
    const loadingRef = useRef();

    useEffect(() => {
        if (news.length === 0) {
            dispatch(fetchNews(0));
        }
    }, [dispatch, news.length]);

    useEffect(() => {
        if (loadingRef.current) {
            const observer = new IntersectionObserver(
                (entries) => {
                    if (entries[0].isIntersecting && hasMore && status !== 'loading') {
                        dispatch(fetchNews(news.length));
                    }
                },
                { threshold: 0.1 }
            );

            observer.observe(loadingRef.current);

            return () => {
                if (loadingRef.current) {
                    observer.unobserve(loadingRef.current);
                }
            };
        }
    }, [dispatch, hasMore, news.length, status]);

    return (
        <div style={{ maxWidth: 800, margin: '0 auto', padding: 20 }}>
            <h1 style={{ textAlign: 'center', marginBottom: 24 }}>Лента новостей</h1>

            {news.map((item) => (
                <NewsCard
                    key={item.id}
                    title={item.title}
                    body={item.body}
                    tags={item.tags}
                    reactions={item.reactions}
                />
            ))}

            <div ref={loadingRef} style={{ textAlign: 'center', padding: 20 }}>
                {status === 'loading' && <Spin size="large" />}
                {!hasMore && <p>Новости закончились</p>}
            </div>

            {status === 'failed' && (
                <Alert message={error} type="error" showIcon style={{ marginTop: 20 }} />
            )}
        </div>
    );
};

export default NewsFeed;