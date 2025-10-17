import React, { useState } from "react";
import { Link } from "react-router-dom";
import scrollText from "@/assets/scroll-text.svg";
import search from "@/assets/search.svg";
import first from "@/assets/First.svg";
import last from "@/assets/Last.svg";
import before from "@/assets/Before.svg";
import next from "@/assets/Next.svg";
import { POSTS_PER_PAGE } from "@/constants/constants";
import { usePosts } from "@/hooks/usePosts";
import Loading from "@/components/Loading";

export default function Home() {
  const { posts, loading } = usePosts();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const indexOfLastPost = currentPage * POSTS_PER_PAGE;
  const indexOfFirstPost = indexOfLastPost - POSTS_PER_PAGE;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  return (
    <div className="post-list mt-6 rounded-2xl">
      {/* Header */}
      <div className="post-list-header flex justify-between">
        <div className="flex gap-2">
          <img src={scrollText} alt="Scroll Text Icon" />
          <h1 className="text-xl">Post List</h1>
        </div>
        <div className="opacity-50">
          <Link className="text-xl" to={"/create"}>+ Create new post</Link>
        </div>
      </div>

      {/* Search */}
      <div className="post-list-search flex justify-between gap-12 items-center">
        <div className="rounded-4xl flex-6 flex items-center gap-2 p-4 search-input">
          <img src={search} alt="" />
          <input
            type="text"
            placeholder="Search for a post..."
            className="w-[100%]"
          />
        </div>
        <div className="flex flex-1 items-center gap-2">
          <label htmlFor="author">Author:</label>
          <select
            id="author"
            defaultValue="all"
            className="rounded-lg p-3 search-input custom-select-arrow cursor-pointer"
          >
            <option value="all">All</option>
            <option value="author1">Author 1</option>
            <option value="author2">Author 2</option>
          </select>
        </div>
      </div>

      {/* Posts */}
      {loading ? (
        <Loading />
      ) : (
        <div className="cursor-pointer">
          {currentPosts.map((post) => (
            <Link key={post.id} to={`/post/${post.id}`}>
              <div className="post-list-item">
                <p>{post.title}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="post-list-pagination flex justify-center items-center gap-2">
        {/* First & Previous */}
        <button
          onClick={() => setCurrentPage(1)}
          disabled={currentPage === 1}
          className="flex justify-center items-center disabled:opacity-50 cursor-pointer"
        >
          <img src={first} alt="" />
        </button>
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="flex justify-center items-center disabled:opacity-50 cursor-pointer"
        >
          <img src={before} alt="" />
        </button>

        {/* Page numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            onClick={() => setCurrentPage(num)}
            className={`flex justify-center items-center cursor-pointer ${
              currentPage === num ? "bg-blue-500 text-white" : ""
            }`}
          >
            {num}
          </button>
        ))}

        {/* Next & Last */}
        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
          className="flex justify-center items-center disabled:opacity-50 cursor-pointer"
        >
          <img src={next} alt="" />
        </button>
        <button
          onClick={() => setCurrentPage(totalPages)}
          disabled={currentPage === totalPages}
          className="flex justify-center items-center disabled:opacity-50 cursor-pointer"
        >
          <img src={last} alt="" />
        </button>
      </div>
    </div>
  );
}
