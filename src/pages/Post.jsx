import React from "react";
import { useParams } from "react-router-dom";
import { usePost } from "@/hooks/usePosts";
import Loading from "@/components/Loading";
import BackToHome from "@/components/BackToHome";
import userImg from "@/assets/user.svg";
import date from "@/assets/date.svg";
import { useUser } from "@/hooks/useUser";

export default function Post() {
  const { id } = useParams();
  const { post, loading, error } = usePost(id);
  const { user } = useUser(post?.userId);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="post mt-6 rounded-2xl">
          {/* Header */}
          <div className="post-header flex flex-col justify-end">
            <BackToHome />
            <h1>{post.title}</h1>
            <div className="flex gap-6">
              <div className="flex gap-2">
                <img src={userImg} alt="" />
                <h2>{user?.name || "unknown"}</h2>
              </div>
              <div className="flex gap-2">
                <img src={date} alt="" />
                <h2>Sun, August 24th, 2025</h2>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="post-content">
            <p className="w-[50%]">{post.body}</p>
          </div>
        </div>
      )}
    </>
  );
}
