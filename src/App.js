import React from 'react';
import { Provider } from 'react-redux';
import store from './store/store';
import NewsFeed from './components/NewsFeed';

function App() {
  return (
      <Provider store={store}>
        <NewsFeed />
      </Provider>
  );
}

export default App;