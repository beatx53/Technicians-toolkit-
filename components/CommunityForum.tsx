
import React, { useState, useEffect } from 'react';
import { ForumPost, ForumComment } from '../types';

const MOCK_POSTS: ForumPost[] = [
    {
        id: 'p1',
        author: 'Sarah Jenkins',
        authorRole: 'Technician',
        title: 'Strange noise in 2018 Civic CVT',
        content: 'Has anyone experienced a whining noise from the transmission only when cold? Fluid levels are fine.',
        likes: 5,
        timestamp: Date.now() - 10000000,
        comments: [
            { id: 'c1', author: 'Mike T', content: 'Check the fluid condition, might be degraded.', timestamp: Date.now() }
        ]
    },
    {
        id: 'p2',
        author: 'Kamal Perera',
        authorRole: 'Student',
        title: 'Best multimeter for beginners?',
        content: 'I am starting my course next week. Should I get Fluke or is a cheaper one okay?',
        likes: 12,
        timestamp: Date.now() - 5000000,
        comments: []
    }
];

const CommunityForum: React.FC = () => {
    const [posts, setPosts] = useState<ForumPost[]>([]);
    const [newPostTitle, setNewPostTitle] = useState('');
    const [newPostContent, setNewPostContent] = useState('');
    const [showNewPostForm, setShowNewPostForm] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem('tech_toolkit_forum');
        if (saved) {
            setPosts(JSON.parse(saved));
        } else {
            setPosts(MOCK_POSTS);
        }
    }, []);

    const savePosts = (newPosts: ForumPost[]) => {
        setPosts(newPosts);
        localStorage.setItem('tech_toolkit_forum', JSON.stringify(newPosts));
    };

    const handleCreatePost = (e: React.FormEvent) => {
        e.preventDefault();
        const post: ForumPost = {
            id: Date.now().toString(),
            author: 'You', // In real app, get from auth
            authorRole: 'Technician',
            title: newPostTitle,
            content: newPostContent,
            likes: 0,
            comments: [],
            timestamp: Date.now()
        };
        savePosts([post, ...posts]);
        setNewPostTitle('');
        setNewPostContent('');
        setShowNewPostForm(false);
    };

    const handleLike = (id: string) => {
        const updated = posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p);
        savePosts(updated);
    };

    return (
        <div className="space-y-6 animate-fade-in pb-20">
            <div className="flex justify-between items-center bg-slate-900/80 backdrop-blur p-6 rounded-xl border border-slate-700 shadow-lg sticky top-20 z-30">
                <div>
                    <h2 className="text-2xl font-bold text-white">Community Hub</h2>
                    <p className="text-gray-400 text-sm">Share knowledge, ask questions, connect.</p>
                </div>
                <button 
                    onClick={() => setShowNewPostForm(!showNewPostForm)}
                    className="bg-electric-blue hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg transition-all"
                >
                    <i className={`fa-solid ${showNewPostForm ? 'fa-xmark' : 'fa-pen'} mr-2`}></i>
                    {showNewPostForm ? 'Cancel' : 'New Post'}
                </button>
            </div>

            {showNewPostForm && (
                <div className="bg-slate-800 border border-slate-600 rounded-xl p-6 animate-fade-in-up">
                    <form onSubmit={handleCreatePost} className="space-y-4">
                        <input
                            required
                            value={newPostTitle}
                            onChange={(e) => setNewPostTitle(e.target.value)}
                            placeholder="Post Title"
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none font-bold"
                        />
                        <textarea
                            required
                            value={newPostContent}
                            onChange={(e) => setNewPostContent(e.target.value)}
                            placeholder="What's on your mind?"
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-electric-blue outline-none h-32"
                        />
                        <div className="flex justify-end">
                            <button type="submit" className="bg-electric-orange text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-600">
                                Post
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="space-y-4">
                {posts.map(post => (
                    <div key={post.id} className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-md hover:border-slate-500 transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white mr-3">
                                    {post.author.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-lg leading-tight">{post.title}</h3>
                                    <div className="flex items-center text-xs text-gray-400 mt-1">
                                        <span className="text-electric-blue font-bold mr-2">{post.author}</span>
                                        <span className="bg-slate-700 px-1.5 rounded mr-2">{post.authorRole}</span>
                                        <span>{new Date(post.timestamp).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <p className="text-gray-300 mb-6 leading-relaxed">
                            {post.content}
                        </p>

                        <div className="flex items-center space-x-6 border-t border-slate-700 pt-4">
                            <button 
                                onClick={() => handleLike(post.id)}
                                className="flex items-center text-gray-400 hover:text-red-500 transition-colors group"
                            >
                                <i className="fa-solid fa-heart mr-2 group-hover:scale-125 transition-transform"></i>
                                {post.likes} Likes
                            </button>
                            <button className="flex items-center text-gray-400 hover:text-white transition-colors">
                                <i className="fa-regular fa-comment mr-2"></i>
                                {post.comments.length} Comments
                            </button>
                            <button className="flex items-center text-gray-400 hover:text-white transition-colors ml-auto">
                                <i className="fa-solid fa-share nodes mr-2"></i> Share
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CommunityForum;
