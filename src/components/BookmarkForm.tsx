import { useState } from "react";
import type { Bookmark } from "../App";

interface Props {
    addBookmark: (bookmark: Bookmark) => void;
}

const BookmarkForm = ({ addBookmark }: Props) => {
    const [title, setTitle] = useState("");
    const [url, setUrl] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!title || !url) return;

        addBookmark({
            id: Date.now(),
            title,
            url,
        });

        setTitle("");
        setUrl("");
    };

    return (
        <div>
            <h3>Add New Bookmark</h3>
            <form onSubmit={handleSubmit} className="form-box">
                <div><input
                    type="text"
                    placeholder="Bookmark Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                </div>
                <div> <input
                    type="url"
                    placeholder="Bookmark URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                /></div>
                <div className="submit-btn">
                    <button>Save</button>
                </div>
            </form>
        </div>
    );
};

export default BookmarkForm;
