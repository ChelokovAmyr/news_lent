import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchNews = createAsyncThunk(
    'news/fetchNews',
    async (skip, { rejectWithValue }) => {
        try {
            const response = await fetch(`https://dummyjson.com/posts?limit=10&skip=${skip}`);
            if (!response.ok) {
                throw new Error('Server Error!');
            }
            const data = await response.json();
            return data.posts;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const newsSlice = createSlice({
    name: 'news',
    initialState: {
        news: [],
        status: 'idle',
        error: null,
        hasMore: true,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchNews.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchNews.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.news = [...state.news, ...action.payload];
                state.hasMore = action.payload.length === 10;
            })
            .addCase(fetchNews.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export default newsSlice.reducer;