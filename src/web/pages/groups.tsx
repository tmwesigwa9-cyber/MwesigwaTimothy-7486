import { useState, useEffect } from "react";
import { Link } from "wouter";

interface Group {
  id: string;
  name: string;
  description: string;
  emoji: string;
  memberCount: number;
  postCount: number;
  isPrivate: boolean;
  isJoined: boolean;
  category: string;
  recentActivity: string;
  color: string;
}

const CATEGORIES = [
  { id: "all", label: "All Groups", emoji: "🌟" },
  { id: "support", label: "Support", emoji: "💛" },
  { id: "study", label: "Study", emoji: "📚" },
  { id: "hobbies", label: "Hobbies", emoji: "🎨" },
  { id: "career", label: "Career", emoji: "💼" },
  { id: "wellness", label: "Wellness", emoji: "🧘" },
];

const MOCK_GROUPS: Group[] = [
  {
    id: "1",
    name: "Anxiety Warriors",
    description: "A safe space for students dealing with anxiety. Share coping strategies, vent, and support each other through tough times.",
    emoji: "💪",
    memberCount: 2847,
    postCount: 1234,
    isPrivate: false,
    isJoined: true,
    category: "support",
    recentActivity: "5 min ago",
    color: "from-rose-400 to-pink-500",
  },
  {
    id: "2",
    name: "STEM Study Squad",
    description: "Math, physics, chemistry, biology - if it's STEM, we've got you covered. Study together, share resources, ask questions.",
    emoji: "🔬",
    memberCount: 5623,
    postCount: 3421,
    isPrivate: false,
    isJoined: false,
    category: "study",
    recentActivity: "12 min ago",
    color: "from-blue-400 to-indigo-500",
  },
  {
    id: "3",
    name: "Creative Souls",
    description: "Artists, musicians, writers, and creators unite! Share your work, get feedback, and find inspiration from fellow creative students.",
    emoji: "🎨",
    memberCount: 1892,
    postCount: 876,
    isPrivate: false,
    isJoined: true,
    category: "hobbies",
    recentActivity: "1 hour ago",
    color: "from-purple-400 to-violet-500",
  },
  {
    id: "4",
    name: "First-Gen College Kids",
    description: "First in your family to go to college? Navigate the unique challenges together with others who understand.",
    emoji: "🎓",
    memberCount: 934,
    postCount: 567,
    isPrivate: true,
    isJoined: false,
    category: "support",
    recentActivity: "2 hours ago",
    color: "from-amber-400 to-orange-500",
  },
  {
    id: "5",
    name: "Med School Hopefuls",
    description: "MCAT prep, application tips, interview experiences, and emotional support for the long journey to med school.",
    emoji: "⚕️",
    memberCount: 3421,
    postCount: 2134,
    isPrivate: false,
    isJoined: false,
    category: "career",
    recentActivity: "30 min ago",
    color: "from-teal-400 to-cyan-500",
  },
  {
    id: "6",
    name: "Mindfulness & Meditation",
    description: "Learn meditation techniques, share your wellness journey, and find peace amidst the chaos of student life.",
    emoji: "🧘",
    memberCount: 1567,
    postCount: 789,
    isPrivate: false,
    isJoined: true,
    category: "wellness",
    recentActivity: "45 min ago",
    color: "from-green-400 to-emerald-500",
  },
  {
    id: "7",
    name: "Gaming Nights",
    description: "Find gaming buddies, discuss your favorite games, organize multiplayer sessions. Because we all need breaks!",
    emoji: "🎮",
    memberCount: 4523,
    postCount: 2876,
    isPrivate: false,
    isJoined: false,
    category: "hobbies",
    recentActivity: "8 min ago",
    color: "from-slate-500 to-slate-700",
  },
  {
    id: "8",
    name: "Immigrant Student Stories",
    description: "Navigating education, culture, and identity as an immigrant student. Share your story, find community.",
    emoji: "🌏",
    memberCount: 1234,
    postCount: 654,
    isPrivate: true,
    isJoined: false,
    category: "support",
    recentActivity: "3 hours ago",
    color: "from-indigo-400 to-blue-500",
  },
];

function Groups() {
  const [mounted, setMounted] = useState(false);
  const [groups, setGroups] = useState(MOCK_GROUPS);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredGroups = selectedCategory === "all"
    ? groups
    : groups.filter(g => g.category === selectedCategory);

  const handleJoinGroup = (groupId: string) => {
    setGroups(groups.map(g => 
      g.id === groupId 
        ? { ...g, isJoined: !g.isJoined, memberCount: g.isJoined ? g.memberCount - 1 : g.memberCount + 1 }
        : g
    ));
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
            <span className="hidden sm:block px-5 py-2.5 text-slate-600 hover:text-slate-800 font-medium transition-colors cursor-pointer">
              Forum
            </span>
          </Link>
          <Link href="/groups">
            <span className="hidden sm:block px-5 py-2.5 text-amber-600 font-semibold transition-colors cursor-pointer">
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
                Find Your Community
              </h1>
              <p className="text-slate-600 mt-2">Join groups that match your interests and needs</p>
            </div>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl font-semibold shadow-lg shadow-amber-200/50 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create Group
            </button>
          </div>

          {/* Category Filters */}
          <div className={`mb-8 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
                    selectedCategory === cat.id
                      ? 'bg-amber-500 text-white shadow-md scale-105'
                      : 'bg-white/50 text-slate-600 hover:bg-white/80'
                  }`}
                >
                  <span>{cat.emoji}</span>
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Groups Grid */}
          <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            {filteredGroups.map((group, index) => (
              <GroupCard
                key={group.id}
                group={group}
                onJoin={() => handleJoinGroup(group.id)}
                delay={index * 50}
              />
            ))}
          </div>

          {filteredGroups.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-slate-700 mb-2">No groups in this category yet</h3>
              <p className="text-slate-500">Be the first to create one!</p>
            </div>
          )}
        </div>
      </main>

      {/* Create Group Modal */}
      {showCreateModal && (
        <CreateGroupModal 
          categories={CATEGORIES.filter(c => c.id !== 'all')}
          onClose={() => setShowCreateModal(false)}
          onSubmit={(newGroup) => {
            setGroups([newGroup, ...groups]);
            setShowCreateModal(false);
          }}
        />
      )}

      {/* Font import */}
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    </div>
  );
}

interface GroupCardProps {
  group: Group;
  onJoin: () => void;
  delay: number;
}

function GroupCard({ group, onJoin, delay }: GroupCardProps) {
  return (
    <Link href={`/groups/${group.id}`}>
      <div 
        className="bg-white/70 backdrop-blur-md rounded-2xl overflow-hidden border border-white/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
        style={{ animationDelay: `${delay}ms` }}
      >
        {/* Header with gradient */}
        <div className={`h-24 bg-gradient-to-r ${group.color} flex items-center justify-center relative`}>
          <span className="text-4xl">{group.emoji}</span>
          {group.isPrivate && (
            <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C9.243 2 7 4.243 7 7v3H6a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2v-8a2 2 0 00-2-2h-1V7c0-2.757-2.243-5-5-5zM9 7c0-1.654 1.346-3 3-3s3 1.346 3 3v3H9V7zm4 10.723V19a1 1 0 01-2 0v-1.277a1.993 1.993 0 01.567-3.677A2.001 2.001 0 0114 16a1.99 1.99 0 01-1 1.723z"/>
              </svg>
              <span className="text-white text-xs font-medium">Private</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-amber-600 transition-colors font-['Nunito',sans-serif]">
            {group.name}
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed line-clamp-2 mb-4">
            {group.description}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {group.memberCount.toLocaleString()} members
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              {group.postCount.toLocaleString()} posts
            </div>
          </div>

          {/* Join Button */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">Active {group.recentActivity}</span>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onJoin();
              }}
              className={`px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-300 ${
                group.isJoined
                  ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:shadow-lg'
              }`}
            >
              {group.isJoined ? 'Joined ✓' : 'Join'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

interface CreateGroupModalProps {
  categories: typeof CATEGORIES;
  onClose: () => void;
  onSubmit: (group: Group) => void;
}

function CreateGroupModal({ categories, onClose, onSubmit }: CreateGroupModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(categories[0].id);
  const [isPrivate, setIsPrivate] = useState(false);
  const [emoji, setEmoji] = useState("💛");

  const EMOJI_OPTIONS = ["💛", "🌟", "🎯", "📚", "💪", "🎨", "🎮", "🌈", "🔥", "✨", "🌙", "☀️"];
  const COLOR_OPTIONS = [
    "from-amber-400 to-orange-500",
    "from-rose-400 to-pink-500",
    "from-blue-400 to-indigo-500",
    "from-green-400 to-emerald-500",
    "from-purple-400 to-violet-500",
    "from-teal-400 to-cyan-500",
  ];
  const [color, setColor] = useState(COLOR_OPTIONS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) return;

    const newGroup: Group = {
      id: Date.now().toString(),
      name,
      description,
      emoji,
      memberCount: 1,
      postCount: 0,
      isPrivate,
      isJoined: true,
      category,
      recentActivity: "Just now",
      color,
    };
    onSubmit(newGroup);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-800 font-['Nunito',sans-serif]">Create a Group</h2>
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
          {/* Emoji Picker */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Group Icon</label>
            <div className="flex flex-wrap gap-2">
              {EMOJI_OPTIONS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEmoji(e)}
                  className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all ${
                    emoji === e ? 'bg-amber-100 ring-2 ring-amber-400' : 'bg-slate-100 hover:bg-slate-200'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          {/* Color Picker */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Banner Color</label>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-10 h-10 rounded-xl bg-gradient-to-r ${c} transition-all ${
                    color === c ? 'ring-2 ring-offset-2 ring-amber-400' : ''
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Group Name</label>
            <input 
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Study Buddies, Mental Health Support"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this group about? Who should join?"
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
            />
          </div>

          {/* Privacy Toggle */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
            <div>
              <p className="font-medium text-slate-700">Private Group</p>
              <p className="text-sm text-slate-500">Only members can see posts</p>
            </div>
            <button
              type="button"
              onClick={() => setIsPrivate(!isPrivate)}
              className={`relative w-12 h-6 rounded-full transition-colors ${isPrivate ? 'bg-amber-500' : 'bg-slate-300'}`}
            >
              <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${isPrivate ? 'left-7' : 'left-1'}`} />
            </button>
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-5 py-3 text-slate-600 hover:bg-slate-100 rounded-xl font-medium transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
            >
              Create Group
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Groups;
