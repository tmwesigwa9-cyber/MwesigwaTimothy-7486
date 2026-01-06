import { useState, useEffect } from "react";
import { Link, useParams } from "wouter";

interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  upvotes: number;
  isUpvoted: boolean;
  replies?: Comment[];
}

interface Post {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  topic: string;
  topicLabel: string;
  topicEmoji: string;
  timestamp: string;
  upvotes: number;
  isUpvoted: boolean;
  comments: Comment[];
}

const MOCK_POST: Post = {
  id: "3",
  author: "asian_kid_problems",
  avatar: "🙃",
  title: "My parents don't understand that B's aren't failures",
  content: `Got a B+ on my chemistry exam and my mom literally didn't speak to me for two days. I studied so hard for that. Why can't they see the effort instead of just the grade?

I spent weeks preparing for this exam. Stayed up late, gave up time with friends, did extra practice problems. And when I came home with the result, expecting maybe a "good job for trying" - I got silence.

It's exhausting trying to live up to expectations that feel impossible. I love my parents and I know they want the best for me, but sometimes I wish they could see that I'm already doing my best.

Does anyone else deal with this? How do you cope with feeling like you're never quite good enough?`,
  topic: "parent-pressure",
  topicLabel: "Parent Pressure",
  topicEmoji: "👨‍👩‍👧",
  timestamp: "5 hours ago",
  upvotes: 156,
  isUpvoted: false,
  comments: [
    {
      id: "c1",
      author: "same_boat",
      avatar: "😔",
      content: "This resonates so much. My dad once said 'B stands for Bad.' I've learned to stop sharing my grades with them unless it's an A. It's sad but it saves my mental health.",
      timestamp: "4 hours ago",
      upvotes: 67,
      isUpvoted: false,
      replies: [
        {
          id: "c1r1",
          author: "asian_kid_problems",
          avatar: "🙃",
          content: "That's actually a good strategy. I might start doing that too. Thanks for sharing 💛",
          timestamp: "4 hours ago",
          upvotes: 23,
          isUpvoted: false,
        },
      ],
    },
    {
      id: "c2",
      author: "therapy_helped",
      avatar: "💪",
      content: "I went through the exact same thing and it really affected my self-esteem. What helped me was talking to a school counselor. They helped me see that my worth isn't defined by grades, and they even had a conversation with my parents. Things aren't perfect now, but they're better. Don't be afraid to reach out for support!",
      timestamp: "3 hours ago",
      upvotes: 89,
      isUpvoted: true,
      replies: [],
    },
    {
      id: "c3",
      author: "immigrant_kid",
      avatar: "🌏",
      content: "My parents came from a country where education was the only way up. I try to remind myself their pressure comes from love, even if it doesn't feel like it. But yeah, it's still really hard. A B+ is an amazing grade btw - be proud of yourself!",
      timestamp: "2 hours ago",
      upvotes: 112,
      isUpvoted: false,
      replies: [],
    },
    {
      id: "c4",
      author: "just_a_student",
      avatar: "📚",
      content: "I've started journaling my achievements separate from grades. Things like 'I understood a hard concept today' or 'I helped a classmate.' It helps me remember I'm more than a letter on a paper.",
      timestamp: "1 hour ago",
      upvotes: 45,
      isUpvoted: false,
      replies: [],
    },
  ],
};

function PostPage() {
  const [mounted, setMounted] = useState(false);
  const [post, setPost] = useState(MOCK_POST);
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const params = useParams();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleUpvotePost = () => {
    setPost({
      ...post,
      upvotes: post.isUpvoted ? post.upvotes - 1 : post.upvotes + 1,
      isUpvoted: !post.isUpvoted,
    });
  };

  const handleUpvoteComment = (commentId: string) => {
    setPost({
      ...post,
      comments: post.comments.map((c) => {
        if (c.id === commentId) {
          return {
            ...c,
            upvotes: c.isUpvoted ? c.upvotes - 1 : c.upvotes + 1,
            isUpvoted: !c.isUpvoted,
          };
        }
        if (c.replies) {
          return {
            ...c,
            replies: c.replies.map((r) =>
              r.id === commentId
                ? { ...r, upvotes: r.isUpvoted ? r.upvotes - 1 : r.upvotes + 1, isUpvoted: !r.isUpvoted }
                : r
            ),
          };
        }
        return c;
      }),
    });
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: `c${Date.now()}`,
      author: "you",
      avatar: "😊",
      content: newComment,
      timestamp: "Just now",
      upvotes: 0,
      isUpvoted: false,
      replies: [],
    };

    setPost({
      ...post,
      comments: [comment, ...post.comments],
    });
    setNewComment("");
  };

  const handleAddReply = (parentId: string) => {
    if (!replyContent.trim()) return;

    const reply: Comment = {
      id: `r${Date.now()}`,
      author: "you",
      avatar: "😊",
      content: replyContent,
      timestamp: "Just now",
      upvotes: 0,
      isUpvoted: false,
    };

    setPost({
      ...post,
      comments: post.comments.map((c) =>
        c.id === parentId
          ? { ...c, replies: [...(c.replies || []), reply] }
          : c
      ),
    });
    setReplyContent("");
    setReplyingTo(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8F0] via-[#FFF5E6] to-[#FFEFD5]">
      {/* Soft decorative blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-peach-200/40 to-amber-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-gradient-to-br from-rose-200/30 to-pink-100/20 rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className={`relative z-10 flex items-center justify-between px-6 py-5 md:px-12 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
        <Link href="/">
          <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-200/50">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="font-semibold text-xl text-slate-800 tracking-tight font-['Nunito',sans-serif]">SafeSpace</span>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/forum">
            <span className="px-5 py-2.5 text-slate-600 hover:text-amber-600 font-medium transition-colors cursor-pointer">
              ← Back to Forum
            </span>
          </Link>
        </div>
      </nav>

      <main className="relative z-10 px-6 md:px-12 py-8">
        <div className="max-w-3xl mx-auto">
          {/* Post */}
          <article className={`bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-white/60 shadow-xl transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex gap-4">
              {/* Upvote Section */}
              <div className="flex flex-col items-center gap-1">
                <button 
                  onClick={handleUpvotePost}
                  className={`p-3 rounded-xl transition-all duration-300 ${
                    post.isUpvoted 
                      ? 'bg-amber-100 text-amber-600' 
                      : 'bg-slate-100 text-slate-400 hover:bg-amber-50 hover:text-amber-500'
                  }`}
                >
                  <svg className="w-6 h-6" fill={post.isUpvoted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                  </svg>
                </button>
                <span className={`font-bold text-lg ${post.isUpvoted ? 'text-amber-600' : 'text-slate-600'}`}>
                  {post.upvotes}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 flex items-center justify-center text-xl">
                    {post.avatar}
                  </div>
                  <div>
                    <span className="font-medium text-slate-700">{post.author}</span>
                    <span className="text-slate-400 text-sm ml-2">• {post.timestamp}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-violet-100 text-violet-700">
                    {post.topicEmoji} {post.topicLabel}
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-slate-800 mb-4 font-['Nunito',sans-serif]">
                  {post.title}
                </h1>
                <div className="prose prose-slate max-w-none">
                  {post.content.split('\n\n').map((paragraph, i) => (
                    <p key={i} className="text-slate-600 leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Add Comment */}
          <div className={`mt-6 bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-white/60 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <form onSubmit={handleAddComment}>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your thoughts or offer support..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none bg-white/50"
              />
              <div className="flex items-center justify-between mt-3">
                <p className="text-sm text-slate-500">💛 Be kind and supportive</p>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Comment
                </button>
              </div>
            </form>
          </div>

          {/* Comments */}
          <div className={`mt-8 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <h2 className="text-xl font-bold text-slate-800 mb-4 font-['Nunito',sans-serif]">
              {post.comments.length} Comments
            </h2>
            <div className="space-y-4">
              {post.comments.map((comment) => (
                <CommentCard
                  key={comment.id}
                  comment={comment}
                  onUpvote={handleUpvoteComment}
                  onReply={(id) => setReplyingTo(id)}
                  isReplying={replyingTo === comment.id}
                  replyContent={replyContent}
                  setReplyContent={setReplyContent}
                  onSubmitReply={() => handleAddReply(comment.id)}
                  onCancelReply={() => setReplyingTo(null)}
                />
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Font import */}
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    </div>
  );
}

interface CommentCardProps {
  comment: Comment;
  onUpvote: (id: string) => void;
  onReply: (id: string) => void;
  isReplying: boolean;
  replyContent: string;
  setReplyContent: (content: string) => void;
  onSubmitReply: () => void;
  onCancelReply: () => void;
  isReply?: boolean;
}

function CommentCard({
  comment,
  onUpvote,
  onReply,
  isReplying,
  replyContent,
  setReplyContent,
  onSubmitReply,
  onCancelReply,
  isReply = false,
}: CommentCardProps) {
  return (
    <div className={`${isReply ? 'ml-12 border-l-2 border-amber-200 pl-4' : ''}`}>
      <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-5 border border-white/40">
        <div className="flex gap-3">
          {/* Upvote */}
          <div className="flex flex-col items-center gap-0.5">
            <button 
              onClick={() => onUpvote(comment.id)}
              className={`p-1.5 rounded-lg transition-all duration-300 ${
                comment.isUpvoted 
                  ? 'bg-amber-100 text-amber-600' 
                  : 'text-slate-400 hover:bg-amber-50 hover:text-amber-500'
              }`}
            >
              <svg className="w-4 h-4" fill={comment.isUpvoted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </button>
            <span className={`text-xs font-bold ${comment.isUpvoted ? 'text-amber-600' : 'text-slate-500'}`}>
              {comment.upvotes}
            </span>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 flex items-center justify-center text-sm">
                {comment.avatar}
              </div>
              <span className="font-medium text-slate-700 text-sm">{comment.author}</span>
              <span className="text-slate-400 text-xs">• {comment.timestamp}</span>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">{comment.content}</p>
            {!isReply && (
              <button 
                onClick={() => onReply(comment.id)}
                className="mt-2 text-xs text-slate-500 hover:text-amber-600 font-medium transition-colors"
              >
                Reply
              </button>
            )}
          </div>
        </div>

        {/* Reply Input */}
        {isReplying && (
          <div className="mt-4 ml-8">
            <textarea
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Write your reply..."
              rows={2}
              className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none bg-white/70"
            />
            <div className="flex justify-end gap-2 mt-2">
              <button 
                onClick={onCancelReply}
                className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={onSubmitReply}
                className="px-4 py-1.5 bg-amber-500 text-white rounded-lg text-sm font-semibold hover:bg-amber-600 transition-colors"
              >
                Reply
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="mt-3 space-y-3">
          {comment.replies.map((reply) => (
            <CommentCard
              key={reply.id}
              comment={reply}
              onUpvote={onUpvote}
              onReply={() => {}}
              isReplying={false}
              replyContent=""
              setReplyContent={() => {}}
              onSubmitReply={() => {}}
              onCancelReply={() => {}}
              isReply
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default PostPage;
