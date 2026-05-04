"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Users,
  MessageCircle,
  Image,
  Camera,
  Award,
  TrendingUp,
  Search,
  Filter,
  Heart,
  Share2,
  Star,
  MapPin,
  Calendar,
  ThumbsUp
} from "lucide-react";
import { useStore } from "@/store/useStore";
import FarmingBackground from "@/components/FarmingBackground";
import AudioButton from "@/components/ui/AudioButton";

interface Post {
  id: string;
  author: string;
  avatar: string;
  content: string;
  imageUrl?: string;
  likes: number;
  comments: number;
  krishiPoints: number;
  timestamp: Date;
  tags: string[];
  location?: string;
}

interface User {
  id: string;
  name: string;
  avatar: string;
  krishiPoints: number;
  posts: number;
  followers: number;
  level: string;
}

// Mock data for community forum
const mockPosts: Post[] = [
  {
    id: "1",
    author: "Ramesh Kumar",
    avatar: "👨‍🌾",
    content: "Harvested my wheat crop today! Used the new organic fertilizer technique shared in the forum. Yield increased by 20% compared to last year. Very happy with the results!",
    imageUrl: "/api/placeholder/placeholder/wheat-harvest.jpg",
    likes: 45,
    comments: 12,
    krishiPoints: 25,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    tags: ["wheat", "harvest", "organic", "success"],
    location: "Banda, UP"
  },
  {
    id: "2",
    author: "Sunita Devi",
    avatar: "👩‍🌾",
    content: "Facing issues with pest control in my tomato plants. Can anyone suggest organic remedies? The leaves are turning yellow and I'm worried about the crop health.",
    imageUrl: "/api/placeholder/placeholder/tomato-pest.jpg",
    likes: 23,
    comments: 18,
    krishiPoints: 15,
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    tags: ["tomato", "pests", "help", "organic"],
    location: "Kanpur Dehat, UP"
  },
  {
    id: "3",
    author: "Vikram Singh",
    avatar: "👨‍🌾",
    content: "Sharing my experience with drip irrigation system. Water usage reduced by 40% and crop quality improved significantly. Highly recommend for small farmers!",
    imageUrl: "/api/placeholder/placeholder/drip-irrigation.jpg",
    likes: 67,
    comments: 24,
    krishiPoints: 35,
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    tags: ["irrigation", "drip", "water-saving", "success"],
    location: "Barabanki, UP"
  },
  {
    id: "4",
    author: "Priya Sharma",
    avatar: "👩‍🌾",
    content: "New variety of basmati rice seeds gave excellent results. Grain quality improved and market price was 15% higher than regular variety. Sharing photos of the harvest!",
    imageUrl: "/api/placeholder/placeholder/basmati-rice.jpg",
    likes: 89,
    comments: 31,
    krishiPoints: 40,
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    tags: ["basmati", "rice", "seeds", "high-quality"],
    location: "Varanasi, UP"
  },
  {
    id: "5",
    author: "Amit Yadav",
    avatar: "👨‍🌾",
    content: "Successfully tried SRI (System of Rice Intensification) method in my paddy field. Reduced water usage by 30% and increased yield. Great technique for water-scarce areas!",
    imageUrl: "/api/placeholder/placeholder/sri-method.jpg",
    likes: 56,
    comments: 19,
    krishiPoints: 30,
    timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000),
    tags: ["rice", "SRI", "water-saving", "innovation"],
    location: "Gorakhpur, UP"
  },
  {
    id: "6",
    author: "Meera Devi",
    avatar: "👩‍🌾",
    content: "My mango orchard is bearing fruit this year! Used organic pest control methods suggested by fellow farmers. No chemical pesticides - just neem oil and cow dung mixture.",
    imageUrl: "/api/placeholder/placeholder/mango-orchard.jpg",
    likes: 78,
    comments: 42,
    krishiPoints: 45,
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    tags: ["mango", "organic", "pest-control", "success"],
    location: "Lucknow, UP"
  },
  {
    id: "8",
    author: "Rajendra Kumar",
    avatar: "👨‍🌾",
    content: "Successfully implemented zero-budget natural farming in my small field. Using only cow dung and farmyard manure. Yield increased by 35% in 2 years! Sharing techniques from our ancestors.",
    imageUrl: "/api/placeholder/placeholder/zero-budget.jpg",
    likes: 124,
    comments: 67,
    krishiPoints: 60,
    timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000),
    tags: ["zero-budget", "natural-farming", "ancestors", "success"],
    location: "Faizabad, UP"
  },
  {
    id: "9",
    author: "Geeta Devi",
    avatar: "👩‍🌾",
    content: "Women's Self Help Group in our village is amazing! We pool resources to buy seeds collectively and share knowledge. Saved 40% on input costs this season. Empowerment through cooperation!",
    imageUrl: "/api/placeholder/placeholder/womens-group.jpg",
    likes: 95,
    comments: 43,
    krishiPoints: 55,
    timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000),
    tags: ["women-empowerment", "cooperation", "savings", "success"],
    location: "Sultanpur, UP"
  },
  {
    id: "10",
    author: "Brijesh Singh",
    avatar: "👨‍🌾",
    content: "Traditional mixed cropping pattern working well: wheat + moong in Kharif, chickpea + mustard in Rabi. Following our village elders' wisdom. No chemical fertilizers needed!",
    imageUrl: "/api/placeholder/placeholder/mixed-cropping.jpg",
    likes: 78,
    comments: 35,
    krishiPoints: 40,
    timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000),
    tags: ["traditional", "mixed-cropping", "wisdom", "organic"],
    location: "Rae Bareli, UP"
  },
  {
    id: "11",
    author: "Anita Yadav",
    avatar: "👩‍🌾",
    content: "Weekly haat (village market) prices shared from our area: Wheat ₹2,900, Mustard ₹3,200, Pulses ₹7,500. Better than mandi prices! Direct selling to consumers saves middleman costs.",
    imageUrl: "/api/placeholder/placeholder/weekly-haat.jpg",
    likes: 156,
    comments: 89,
    krishiPoints: 70,
    timestamp: new Date(Date.now() - 22 * 60 * 60 * 1000),
    tags: ["haat", "market-prices", "direct-selling", "village-economy"],
    location: "Unnao, UP"
  }
];

const mockUsers: User[] = [
  {
    id: "1",
    name: "Ramesh Kumar",
    avatar: "👨‍🌾",
    krishiPoints: 1250,
    posts: 45,
    followers: 234,
    level: "Expert Farmer"
  },
  {
    id: "2",
    name: "Sunita Devi",
    avatar: "👩‍🌾",
    krishiPoints: 890,
    posts: 32,
    followers: 156,
    level: "Progressive Farmer"
  },
  {
    id: "3",
    name: "Vikram Singh",
    avatar: "👨‍🌾",
    krishiPoints: 2100,
    posts: 67,
    followers: 445,
    level: "Master Farmer"
  },
  {
    id: "4",
    name: "Amit Yadav",
    avatar: "👨‍🌾",
    krishiPoints: 1850,
    posts: 38,
    followers: 312,
    level: "Agriculture Expert"
  },
  {
    id: "5",
    name: "Meera Devi",
    avatar: "👩‍🌾",
    krishiPoints: 1675,
    posts: 52,
    followers: 289,
    level: "Organic Farming Specialist"
  }
];

export default function CommunityForumPage() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const currentLanguage = useStore((state) => state.currentLanguage);
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>(mockPosts);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [newPost, setNewPost] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const [activeTab, setActiveTab] = useState<'posts' | 'users' | 'leaderboard'>('posts');
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (currentLanguage) {
      i18n.changeLanguage(currentLanguage);
    }
  }, [currentLanguage, i18n]);

  useEffect(() => {
    // Filter posts based on search and tag
    let filtered = posts;
    
    if (searchTerm) {
      filtered = filtered.filter(post => 
        post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedTag) {
      filtered = filtered.filter(post => post.tags.includes(selectedTag));
    }
    
    setFilteredPosts(filtered);
  }, [posts, searchTerm, selectedTag]);

  const handleBackClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = { x, y, id: Date.now() };
    setRipples([...ripples, newRipple]);
    
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
    
    setIsExiting(true);
    setTimeout(() => {
      router.push("/");
    }, 300);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const handlePostSubmit = () => {
    if (newPost.trim() || selectedImage) {
      const post: Post = {
        id: Date.now().toString(),
        author: "You", // In real app, this would be the logged-in user
        avatar: "👤",
        content: newPost,
        imageUrl: selectedImage ? URL.createObjectURL(selectedImage) : undefined,
        likes: 0,
        comments: 0,
        krishiPoints: selectedImage ? 50 : 10, // More points for posts with images
        timestamp: new Date(),
        tags: newPost.toLowerCase().split(' ').filter(word => word.includes('#')).map(word => word.replace('#', '')),
        location: "Your Location"
      };
      
      setPosts([post, ...posts]);
      setNewPost("");
      setSelectedImage(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      
      // Award KrishiPoints for posting
      alert(`🎉 Earned ${post.krishiPoints} KrishiPoints for your post! Keep sharing to earn more points.`);
    }
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1, krishiPoints: post.krishiPoints + 5 }
        : post
    ));
  };

  const getAllTags = () => {
    const tags = new Set<string>();
    posts.forEach(post => post.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  };

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'just now';
  };

  return (
    <div className={`fixed inset-0 flex flex-col bg-linear-to-br from-purple-50 via-pink-50 to-rose-50 transition-transform duration-300 ${isExiting ? 'translate-x-full' : 'translate-x-0'}`}>
      <FarmingBackground />
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        {/* Header */}
        <header className="px-2 pt-2 sm:px-3 sm:pt-3">
          <div className="bg-white/70 backdrop-blur-2xl rounded-2xl sm:rounded-3xl border border-purple-100/50 px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 shadow-xl">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleBackClick}
                className="relative p-2 hover:bg-purple-100 rounded-full transition-colors overflow-hidden"
                aria-label="Back to home"
              >
                {ripples.map((ripple) => (
                  <span
                    key={ripple.id}
                    className="absolute rounded-full bg-purple-400/40 animate-ripple pointer-events-none"
                    style={{
                      left: ripple.x,
                      top: ripple.y,
                      width: '20px',
                      height: '20px',
                      transform: 'translate(-50%, -50%)',
                      animation: 'ripple 0.6s ease-out',
                    }}
                  />
                ))}
                <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-purple-700 relative z-10" />
              </button>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg shrink-0 overflow-hidden border border-purple-100">
                <img src="/logo_krishisaathi.jpg" alt="KrishiSaathi Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-800">{t('Community Forum')}</h2>
                <p className="text-xs text-gray-600 hidden sm:block">{t('Connect with farmers, share experiences, earn KrishiPoints')}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="px-3 sm:px-4 py-3">
          <div className="flex gap-2 bg-white/60 backdrop-blur-sm rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                activeTab === 'posts' 
                  ? 'bg-purple-500 text-white shadow-md' 
                  : 'hover:bg-purple-50 text-gray-700'
              }`}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              {t('Posts')}
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                activeTab === 'users' 
                  ? 'bg-purple-500 text-white shadow-md' 
                  : 'hover:bg-purple-50 text-gray-700'
              }`}
            >
              <Users className="w-4 h-4 mr-2" />
              {t('Farmers')}
            </button>
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                activeTab === 'leaderboard' 
                  ? 'bg-purple-500 text-white shadow-md' 
                  : 'hover:bg-purple-50 text-gray-700'
              }`}
            >
              <Award className="w-4 h-4 mr-2" />
              {t('Leaderboard')}
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-3 sm:p-4 overflow-y-auto">
          {activeTab === 'posts' && (
            <div className="max-w-6xl mx-auto space-y-4">
              {/* Create Post */}
              <div className="bg-white rounded-2xl p-4 shadow-lg border border-purple-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-purple-600" />
                  {t('Share Your Farming Experience')}
                </h3>
                
                <div className="space-y-4">
                  <textarea
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    placeholder={t('Share your farming tips, ask questions, or show your harvest...')}
                    className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    rows={3}
                  />
                  
                  <div className="flex items-center gap-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="post-image-upload"
                    />
                    <label
                      htmlFor="post-image-upload"
                      className="flex items-center gap-2 px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg cursor-pointer transition-colors"
                    >
                      <Camera className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        {selectedImage ? selectedImage.name : t('Add Photo')}
                      </span>
                    </label>
                    
                    <button
                      onClick={handlePostSubmit}
                      disabled={!newPost.trim() && !selectedImage}
                      className="px-6 py-2 bg-linear-to-r from-purple-500 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <Star className="w-4 h-4 mr-2" />
                      {t('Post & Earn Points')}
                    </button>
                  </div>
                </div>
              </div>

              {/* Search and Filter */}
              <div className="bg-white rounded-2xl p-4 shadow-lg border border-purple-200">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder={t('Search posts or farmers...')}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <select
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">{t('All Tags')}</option>
                    {getAllTags().map(tag => (
                      <option key={tag} value={tag}>#{tag}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Posts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white rounded-2xl shadow-lg border border-purple-200 overflow-hidden hover:shadow-xl transition-all cursor-pointer"
                    onClick={() => setSelectedPost(post)}
                  >
                    {/* Post Image */}
                    {post.imageUrl && (
                      <div className="relative h-48 bg-gray-100">
                        <img
                          src={post.imageUrl}
                          alt={post.content}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 bg-purple-600 text-white px-2 py-1 rounded-full text-xs font-bold">
                          📸 +50
                        </div>
                      </div>
                    )}
                    
                    {/* Post Content */}
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-lg">
                            {post.avatar}
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-800">{post.author}</h4>
                            <p className="text-xs text-gray-500">{formatTimeAgo(post.timestamp)}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-yellow-600">
                            <Award className="w-4 h-4" />
                            <span className="font-bold">{post.krishiPoints}</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-700 mb-3 line-clamp-3">{post.content}</p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {post.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      
                      {/* Location */}
                      {post.location && (
                        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
                          <MapPin className="w-3 h-3" />
                          <span>{post.location}</span>
                        </div>
                      )}
                      
                      {/* Actions */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleLike(post.id);
                            }}
                            className="flex items-center gap-1 hover:text-purple-600 transition-colors"
                          >
                            <Heart className="w-4 h-4" />
                            <span>{post.likes}</span>
                          </button>
                          <button className="flex items-center gap-1 hover:text-purple-600 transition-colors">
                            <MessageCircle className="w-4 h-4" />
                            <span>{post.comments}</span>
                          </button>
                        </div>
                        <AudioButton 
                          text={`${post.author} says: ${post.content}`}
                          className="text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockUsers.map((user) => (
                  <div
                    key={user.id}
                    className="bg-white rounded-2xl p-4 shadow-lg border border-purple-200 hover:shadow-xl transition-all"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-xl">
                        {user.avatar}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">{user.name}</h4>
                        <p className="text-sm text-purple-600 font-semibold">{user.level}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('KrishiPoints')}</span>
                        <span className="font-bold text-purple-600">{user.krishiPoints}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('Posts')}</span>
                        <span className="font-bold">{user.posts}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('Followers')}</span>
                        <span className="font-bold">{user.followers}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'leaderboard' && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-200">
                <h3 className="text-xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center gap-2">
                  <Award className="w-6 h-6 text-purple-600" />
                  {t('KrishiPoints Leaderboard')}
                </h3>
                
                <div className="space-y-3">
                  {mockUsers
                    .sort((a, b) => b.krishiPoints - a.krishiPoints)
                    .slice(0, 10)
                    .map((user, index) => (
                      <div
                        key={user.id}
                        className="flex items-center gap-4 p-3 rounded-lg hover:bg-purple-50 transition-colors"
                      >
                        <div className="flex items-center justify-center w-8 h-8 bg-purple-100 rounded-full text-lg font-bold text-purple-600">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-xl">
                              {user.avatar}
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800">{user.name}</h4>
                              <p className="text-sm text-purple-600 font-semibold">{user.level}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-purple-600">{user.krishiPoints}</div>
                            <div className="text-xs text-gray-500">{t('points')}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Post Detail Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">{t('Post Details')}</h3>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              
              {selectedPost.imageUrl && (
                <img
                  src={selectedPost.imageUrl}
                  alt={selectedPost.content}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
              )}
              
              <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-xl">
                  {selectedPost.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{selectedPost.author}</h4>
                  <p className="text-sm text-gray-500">{selectedPost.timestamp.toLocaleString()}</p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-4">{selectedPost.content}</p>
              
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{selectedPost.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>{selectedPost.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4" />
                  <span>{selectedPost.comments}</span>
                </div>
                <div className="flex items-center gap-1 text-yellow-600">
                  <Award className="w-4 h-4" />
                  <span className="font-bold">{selectedPost.krishiPoints}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
