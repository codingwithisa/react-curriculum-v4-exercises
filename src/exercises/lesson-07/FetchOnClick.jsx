import './Lesson07Styles.css';
import { useState } from 'react';
import { getSinglePost } from './api.js';

export default function FetchOnClick() {
  const [post, setPost] = useState(null);

  const handleFetchPost = async () => {
    try {
      const postData = await getSinglePost(1);
      setPost(postData);
    } catch (error) {
      console.error('[FetchOnClick]: Error fetching post:', error);
    }
  };

  return (
    <div className="root">
      <h1 className="heading">Fetch single post on click</h1>
      <button type="button" onClick={handleFetchPost}>
        Get post
      </button>
      <div className="content">
        {post ? (
          <>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </>
        ) : (
          <p>Click the button to fetch a post.</p>
        )}
      </div>
    </div>
  );
}
