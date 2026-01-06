import { useState, useEffect } from "react";
import { Link } from "wouter";

interface Post {
  id: string;
  author: string;
  avatar: string;
  title: string;
  content: string;
  topic: string;
  timestamp: string;
  upvotes: number;
  commentCount: number;
  isUpvoted: boolean;
}

const TOPICS = [
  { id: "all", label: "All Posts", emoji: "🌟", color: "bg-slate-100 text-slate-700 border-slate-200" },
  { id: "study-stress", label: "Study Stress", emoji: "📚", color: "bg-amber-100 text-amber-700 border-amber-200" },
  { id: "exam-anxiety", label: "Exam Anxiety", emoji: "😰", color: "bg-rose-100 text-rose-700 border-rose-200" },
  { id: "parent-pressure", label: "Parent Pressure", emoji: "👨‍👩‍👧", color: "bg-violet-100 text-violet-700 border-violet-200" },
  { id: "mental-health", label: "Mental Health", emoji: "💭", color: "bg-teal-100 text-teal-700 border-teal-200" },
  { id: "career-confusion", label: "Career Confusion", emoji: "🎯", color: "bg-blue-100 text-blue-700 border-blue-200" },
  { id: "social-life", label: "Social Life", emoji: "🤝", color: "bg-green-100 text-green-700 border-green-200" },
  { id: "generational-gap", label: "Generational Gap", emoji: "🌉", color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
];

const MOCK_POSTS: Post[] = [
  {
    id: "1",
    author: "stressed_student",
    avatar: "😔",
    title: "Can't focus on studying anymore... anyone else feeling burned out?",
    content: "I used to love learning but now everything feels so overwhelming. I'm constantly exhausted and my grades are slipping. Anyone have tips for getting through this?",
    topic: "study-stress",
    timestamp: "2 hours ago",
    upvotes: 47,
    commentCount: 23,
    isUpvoted: false,
  },
  {
    id: "2",
    author: "exam_survivor",
    avatar: "😓",
    title: "Finals are next week and I'm panicking",
    content: "I've barely slept in days. The pressure is insane. My parents expect straight A's and I don't know if I can deliver. How do you guys cope with exam season?",
    topic: "exam-anxiety",
    timestamp: "4 hours ago",
    upvotes: 89,
    commentCount: 45,
    isUpvoted: true,
  },
  {
    id: "3",
    author: "asian_kid_problems",
    avatar: "🙃",
    title: "My parents don't understand that B's aren't failures",
    content: "Got a B+ on my chemistry exam and my mom literally didn't speak to me for two days. I studied so hard for that. Why can't they see the effort instead of just the grade?",
    topic: "parent-pressure",
    timestamp: "5 hours ago",
    upvotes: 156,
    commentCount: 72,
    isUpvoted: false,
  },
  {
    id: "4",
    author: "anonymous_user",
    avatar: "💫",
    title: "Is it normal to feel empty even when things are going okay?",
    content: "Everything in my life is objectively fine - decent grades, friends, family. But I feel this constant emptiness. Should I see someone about this?",
    topic: "mental-health",
    timestamp: "6 hours ago",
    upvotes: 234,
    commentCount: 98,
    isUpvoted: false,
  },
  {
    id: "5",
    author: "future_unclear",
    avatar: "🤔",
    title: "Everyone knows what they want to be except me",
    content: "I'm a junior and all my friends have their whole lives planned out. Medicine, law, engineering. I have no idea what I even like anymore. Is it too late to figure it out?",
    topic: "career-confusion",
    timestamp: "8 hours ago",
    upvotes: 112,
    commentCount: 56,
    isUpvoted: false,
  },
  {
    id: "6",
    author: "lonely_in_crowd",
    avatar: "🥺",
    title: "Making friends in college is so much harder than they said",
    content: "Everyone seems to already have their friend groups. I eat lunch alone most days. In high school I had my people but now I feel invisible. Any advice?",
    topic: "social-life",
    timestamp: "10 hours ago",
    upvotes: 78,
    commentCount: 41,
    isUpvoted: false,
  },
  {
    id: "7",
    author: "gen_z_confused",
    avatar: "📱",
    title: "My parents think my anxiety is just 'being dramatic'",
    content: "I tried explaining panic attacks to my dad and he said 'we didn't have those in our day'. How do I make them understand that mental health is real?",
    topic: "generational-gap",
    timestamp: "12 hours ago",
    upvotes: 203,
    commentCount: 87,
    isUpvoted: true,
  },
];

function Forum() {
  const [mounted, setMounted] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [showNewPostModal, setShowNewPostModal] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredPosts = selectedTopic === "all" 
    ? posts 
    : posts.filter(p => p.topic === selectedTopic);

  const handleUpvote = (postId: string) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          upvotes: p.isUpvoted ? p.upvotes - 1 : p.upvotes + 1,
          isUpvoted: !p.isUpvoted
        };
      }
      return p;
    }));
  };

  const getTopicInfo = (topicId: string) => {
    return TOPICS.find(t => t.id === topicId) || TOPICS[0];
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8F0] via-[#FFF5E6] to-[#FFEFD5]">
      {/* Soft decorative blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-peach-200/40 to-amber-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-gradient-to-br from-rose-200/30 to-pink-100/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-72 h-72 bg-gradient-to-br from-teal-100/30 to-cyan-100/20 rounded-full blur-3xl" />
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
            <span className="hidden sm:block px-5 py-2.5 text-amber-600 font-semibold transition-colors cursor-pointer">
              Forum
            </span>
          </Link>
          <Link href="/groups">
            <span className="hidden sm:block px-5 py-2.5 text-slate-600 hover:text-slate-800 font-medium transition-colors cursor-pointer">
              Groups
            </span>
          </Link>
          <Link href="/chat">
            <span className="hidden sm:block px-5 py-2.5 text-slate-600 hover:text-slate-800 font-medium transition-colors cursor-pointer">
              Chat
            </span>
          </Link>
          <button className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-amber-300/40 transition-all duration-300 hover:-translate-y-0.5">
            Sign In
          </button>
        </div>
      </nav>

      <main className="relative z-10 px-6 md:px-12 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800 font-['Nunito',sans-serif]">
                Community Forum
              </h1>
              <p className="text-slate-600 mt-2">Share your struggles, find your support</p>
            </div>
            <button 
              onClick={() => setShowNewPostModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl font-semibold shadow-lg shadow-amber-200/50 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Post
            </button>
          </div>

          {/* Topic Filters */}
          <div className={`mb-8 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 border ${
                    selectedTopic === topic.id
                      ? `${topic.color} shadow-md scale-105`
                      : 'bg-white/50 text-slate-600 border-white/60 hover:bg-white/80'
                  }`}
                >
                  <span>{topic.emoji}</span>
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

          {/* Posts List */}
          <div className={`space-y-4 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {filteredPosts.map((post, index) => {
              const topicInfo = getTopicInfo(post.topic);
              return (
                <Link key={post.id} href={`/forum/post/${post.id}`}>
                  <article 
                    className="bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-white/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex gap-4">
                      {/* Upvote Section */}
                      <div 
                        className="flex flex-col items-center gap-1"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleUpvote(post.id);
                        }}
                      >
                        <button className={`p-2 rounded-xl transition-all duration-300 ${
                          post.isUpvoted 
                            ? 'bg-amber-100 text-amber-600' 
                            : 'bg-slate-100 text-slate-400 hover:bg-amber-50 hover:text-amber-500'
                        }`}>
                          <svg className="w-5 h-5" fill={post.isUpvoted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                        </button>
                        <span className={`font-bold text-sm ${post.isUpvoted ? 'text-amber-600' : 'text-slate-600'}`}>
                          {post.upvotes}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-200 to-rose-200 flex items-center justify-center text-lg">
                            {post.avatar}
                          </div>
                          <span className="text-slate-600 text-sm font-medium">{post.author}</span>
                          <span className="text-slate-400 text-sm">•</span>
                          <span className="text-slate-400 text-sm">{post.timestamp}</span>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${topicInfo.color}`}>
                            {topicInfo.emoji} {topicInfo.label}
                          </span>
                        </div>
                        <h2 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-amber-600 transition-colors font-['Nunito',sans-serif]">
                          {post.title}
                        </h2>
                        <p className="text-slate-600 text-sm line-clamp-2 leading-relaxed">
                          {post.content}
                        </p>
                        <div className="flex items-center gap-4 mt-4">
                          <button className="flex items-center gap-1.5 text-slate-500 hover:text-amber-600 transition-colors text-sm">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                            {post.commentCount} comments
                          </button>
                          <button className="flex items-center gap-1.5 text-slate-500 hover:text-amber-600 transition-colors text-sm">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
                            Share
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-slate-700 mb-2">No posts yet in this topic</h3>
              <p className="text-slate-500">Be the first to start a conversation!</p>
            </div>
          )}
        </div>
      </main>

      {/* New Post Modal */}
      {showNewPostModal && (
        <NewPostModal 
          topics={TOPICS.filter(t => t.id !== 'all')} 
          onClose={() => setShowNewPostModal(false)}
          onSubmit={(newPost) => {
            setPosts([newPost, ...posts]);
            setShowNewPostModal(false);
          }}
        />
      )}

      {/* Font import */}
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    </div>
  );
}

interface NewPostModalProps {
  topics: typeof TOPICS;
  onClose: () => void;
  onSubmit: (post: Post) => void;
}

function NewPostModal({ topics, onClose, onSubmit }: NewPostModalProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState(topics[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newPost: Post = {
      id: Date.now().toString(),
      author: "you",
      avatar: "😊",
      title,
      content,
      topic,
      timestamp: "Just now",
      upvotes: 0,
      commentCount: 0,
      isUpvoted: false,
    };
    onSubmit(newPost);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-3xl p-8 w-full max-w-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800 font-['Nunito',sans-serif]">Share Your Thoughts</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <svg className="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Topic</label>
            <select 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            >
              {topics.map((t) => (
                <option key={t.id} value={t.id}>{t.emoji} {t.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Title</label>
            <input 
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Your thoughts</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share what you're going through..."
              rows={5}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
            />
          </div>

          <div className="flex items-center justify-between pt-4">
            <p className="text-sm text-slate-500">💛 This is a judgement-free zone</p>
            <div className="flex gap-3">
              <button 
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-6 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                Post
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Forum;
