import { useEffect, useState } from 'react';
import './App.css'
import BookmarkForm from './components/BookmarkForm';
import BookmarkList from './components/BookmarkList';
import Header from './components/Header';
import Navbar from './components/Navbar';
export interface Bookmark {
  id: number;
  title: string | null;
  url: string;
}

function App() {
  const storedBookmarks = localStorage.getItem("bookmarks");

  const [bookmarks, setBookmarks] = useState<Bookmark[]>(
    storedBookmarks ? JSON.parse(storedBookmarks) : []
  );

  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);


  const addBookmark = (bookmark: Bookmark) => {
    setBookmarks([...bookmarks, bookmark]);
  };
  const deleteBookmark = (id: number) => {
    const updated = bookmarks.filter((b) => b.id !== id);
    setBookmarks(updated);
  };
  return (
    <div className="app">
      <Navbar />
      <Header />

      
        <div className="BookmarkForm-box">
          <BookmarkForm addBookmark={addBookmark} />
        </div>

        <div className="bookformlist-box">
          <BookmarkList bookmarks={bookmarks} deleteBookmark={deleteBookmark}/>
        </div>
    </div>
  );
}

export default App;
