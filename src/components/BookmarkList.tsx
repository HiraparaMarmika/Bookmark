import { RiBookmark3Fill } from "react-icons/ri";
import type { Bookmark } from "../App";
import { MdDelete } from "react-icons/md";

interface Props {
    bookmarks: Bookmark[];
    deleteBookmark: (id: number) => void; 
}

const BookmarkList = ({ bookmarks,deleteBookmark }: Props) => {
    return (
        <div>
            <div className="bookmarklist-header">
                <h3>Saved Bookmarks</h3>
                <RiBookmark3Fill className="bookmark-icon" />
            </div>

            <div className="bookmark-content">
                {bookmarks.length === 0 ? (
                    <p className="no-bookmarks">No bookmarks added</p>
                ) : (
                    bookmarks.map((b) => (
                        <div key={b.id} className="bookmark-list">
                            <a href={b.url ?? "#"} target="_blank" rel="noopener noreferrer">
                                {b.title}
                            </a>
                            <MdDelete className="dlt-icon"       onClick={() => deleteBookmark(b.id)} />
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default BookmarkList;
