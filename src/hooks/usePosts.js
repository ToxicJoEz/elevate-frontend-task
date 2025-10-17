import { useState, useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "@/constants/constants";

export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/posts`)
      .then((res) => setPosts(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { posts, loading, error };
}

export function usePost(postId) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!postId) return;

    setLoading(true);
    axios
      .get(`${BASE_URL}/posts/${postId}`)
      .then((res) => setPost(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [postId]);

  return { post, loading, error };
}
