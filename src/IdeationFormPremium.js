import React, { useState } from 'react';
import generateIdeas from './ideaGenerator';

// 60+ famous and trending niches
const PREMADE_NICHES = [
  'Tech', 'Programming', 'Web Development', 'Mobile Development', 'AI', 'Data Science', 'Cybersecurity', 'Gadgets', 'Tech News', 'Productivity',
  'Finance', 'Investing', 'Stocks', 'Crypto', 'Side Hustles', 'Budgeting', 'Real Estate',
  'Gaming', 'Esports', 'Retro Gaming', 'Game Development', 'Streaming',
  'Travel', 'Travel Hacking', 'Backpacking', 'Solo Travel', 'Family Travel', 'Budget Travel',
  'Cooking', 'Baking', 'Healthy Eating', 'Vegetarian', 'Vegan', 'Street Food', 'Food Reviews', 'Coffee', 'Tea',
  'Fitness', 'Home Workouts', 'Bodybuilding', 'Yoga', 'Pilates', 'Running',
  'Health', 'Mental Health', 'Self-Improvement', 'Mindfulness', 'Productivity Hacks',
  'Education', 'Study Tips', 'Language Learning', 'English Learning', 'Math', 'Science',
  'Beauty', 'Skincare', 'Haircare', 'Makeup', 'Men’s Grooming', 'Fashion',
  'Music', 'Singing', 'Guitar', 'Piano', 'Music Production',
  'Photography', 'Photo Editing', 'Videography', 'Filmmaking',
  'DIY', 'Home Improvement', 'Gardening', 'Interior Design',
  'Parenting', 'Pregnancy', 'Family Life', 'Kids Education',
  'Pets', 'Dog Training', 'Cat Care',
  'Cars', 'Motorcycles', 'Car Detailing',
  'Outdoors', 'Camping', 'Fishing', 'Hiking',
  'Books', 'Movies', 'Anime', 'Comics',
  'Art', 'Drawing', 'Painting', 'Graphic Design', 'UI/UX',
  'Marketing', 'Digital Marketing', 'Sales', 'Freelancing', 'Remote Work', 'Entrepreneurship',
  'History', 'Space', 'Science Explained'
];

// Audience options per niche (defaults to GLOBAL_AUDIENCES if niche not found)
const GLOBAL_AUDIENCES = [
  'Beginners', 'Intermediate', 'Advanced', 'Students', 'Professionals', 'Hobbyists',
  'Teens', 'Young Adults', 'Adults', 'Seniors', 'Parents', 'Teachers', 'Content Creators',
  'Entrepreneurs', 'Freelancers', 'Small Business Owners'
];

const NICHE_AUDIENCES = {
  Tech: ['Gadget Lovers', 'Early Adopters', 'Beginners', 'Power Users', 'Developers', 'Apple Users', 'Android Users'],
  Programming: ['Beginners', 'Intermediate', 'Advanced', 'Web Developers', 'Backend Developers', 'Frontend Developers'],
  'Web Development': ['Beginners', 'JavaScript Devs', 'React Developers', 'Backend Devs', 'UI/UX Enthusiasts'],
  'Mobile Development': ['Android Devs', 'iOS Devs', 'Cross-Platform Devs', 'Beginners'],
  AI: ['Beginners', 'ML Practitioners', 'Data Scientists', 'Product Managers'],
  'Data Science': ['Beginners', 'Python Users', 'Analysts', 'Researchers'],
  Cybersecurity: ['Beginners', 'Ethical Hackers', 'Security Analysts', 'IT Professionals'],
  Gadgets: ['Gadget Lovers', 'Tech Shoppers', 'Budget Buyers', 'Premium Buyers'],
  'Tech News': ['Early Adopters', 'Industry Watchers', 'Gadget Lovers'],
  Productivity: ['Students', 'Busy Professionals', 'Entrepreneurs', 'Remote Workers'],
  Finance: ['Beginners', 'Young Adults', 'Professionals', 'Parents'],
  Investing: ['Beginners', 'Long-term Investors', 'Day Traders', 'Retirees'],
  Stocks: ['Beginners', 'Value Investors', 'Growth Investors', 'Dividend Investors'],
  Crypto: ['Beginners', 'Traders', 'HODLers', 'DeFi Enthusiasts'],
  'Side Hustles': ['Beginners', 'Students', 'Busy Professionals', 'Entrepreneurs'],
  Budgeting: ['Beginners', 'Families', 'Young Adults', 'Savers'],
  'Real Estate': ['Beginners', 'First-Time Buyers', 'Investors', 'Agents'],
  Gaming: ['Casual Gamers', 'Competitive Players', 'PC Gamers', 'Console Gamers'],
  Esports: ['Fans', 'Aspiring Pros', 'Coaches', 'Analysts'],
  'Retro Gaming': ['Collectors', 'Retro Fans', 'Casual Gamers'],
  'Game Development': ['Beginners', 'Indie Devs', 'Unity Devs', 'Unreal Devs'],
  Streaming: ['Aspiring Streamers', 'Content Creators', 'Beginners'],
  Travel: ['Budget Travelers', 'Solo Travelers', 'Families', 'Couples'],
  'Travel Hacking': ['Budget Travelers', 'Frequent Flyers', 'Beginners'],
  Backpacking: ['Students', 'Budget Travelers', 'Solo Travelers'],
  'Solo Travel': ['Women', 'Men', 'Beginners'],
  'Family Travel': ['Parents', 'Kids', 'Budget Travelers'],
  'Budget Travel': ['Students', 'Beginners', 'Families'],
  Cooking: ['Home Cooks', 'Beginners', 'Busy Professionals', 'Foodies'],
  Baking: ['Beginners', 'Home Bakers', 'Cake Lovers', 'Bread Lovers'],
  'Healthy Eating': ['Beginners', 'Athletes', 'Weight Loss', 'Busy Professionals'],
  Vegetarian: ['Beginners', 'Home Cooks', 'Health Enthusiasts'],
  Vegan: ['Beginners', 'Home Cooks', 'Health Enthusiasts'],
  'Street Food': ['Foodies', 'Travelers', 'Beginners'],
  'Food Reviews': ['Foodies', 'Local Diners', 'Travelers'],
  Coffee: ['Beginners', 'Home Baristas', 'Cafe Lovers'],
  Tea: ['Beginners', 'Health Enthusiasts', 'Tea Lovers'],
  Fitness: ['Beginners', 'Weight Loss', 'Bodybuilding', 'Women', 'Men', 'Seniors'],
  'Home Workouts': ['Beginners', 'Busy Professionals', 'Women', 'Men'],
  Bodybuilding: ['Beginners', 'Intermediate', 'Advanced', 'Men', 'Women'],
  Yoga: ['Beginners', 'Intermediate', 'Seniors', 'Women'],
  Pilates: ['Beginners', 'Intermediate', 'Women'],
  Running: ['Beginners', 'Marathoners', 'Women', 'Men'],
  Health: ['Beginners', 'Parents', 'Seniors', 'Women', 'Men'],
  'Mental Health': ['Beginners', 'Teens', 'Young Adults', 'Parents'],
  'Self-Improvement': ['Beginners', 'Entrepreneurs', 'Students', 'Professionals'],
  Mindfulness: ['Beginners', 'Meditators', 'Stress Relief'],
  'Productivity Hacks': ['Students', 'Professionals', 'Entrepreneurs', 'Remote Workers'],
  Education: ['Students', 'Teachers', 'Parents', 'Lifelong Learners'],
  'Study Tips': ['High School', 'College', 'Grad Students'],
  'Language Learning': ['Beginners', 'Intermediate', 'Advanced', 'English Learners'],
  'English Learning': ['Beginners', 'Intermediate', 'Advanced'],
  Math: ['Beginners', 'High School', 'College'],
  Science: ['Beginners', 'Students', 'Curious Minds'],
  Beauty: ['Beginners', 'Makeup Lovers', 'Skincare Enthusiasts', 'Men'],
  Skincare: ['Beginners', 'Acne-Prone', 'Anti-Aging', 'Sensitive Skin'],
  Haircare: ['Beginners', 'Curly Hair', 'Men', 'Women'],
  Makeup: ['Beginners', 'Intermediate', 'Glam Lovers', 'Natural Looks'],
  "Men’s Grooming": ['Beginners', 'Beard Care', 'Haircare'],
  Fashion: ['Beginners', 'Streetwear', 'Minimalist', 'Luxury'],
  Music: ['Beginners', 'Singers', 'Instrumentalists', 'Producers'],
  Singing: ['Beginners', 'Intermediate', 'Advanced'],
  Guitar: ['Beginners', 'Intermediate', 'Advanced'],
  Piano: ['Beginners', 'Intermediate', 'Advanced'],
  'Music Production': ['Beginners', 'Beatmakers', 'Mixing & Mastering'],
  Photography: ['Beginners', 'Mobile Photographers', 'DSLR Users'],
  'Photo Editing': ['Beginners', 'Lightroom Users', 'Photoshop Users'],
  Videography: ['Beginners', 'YouTubers', 'Filmmakers'],
  Filmmaking: ['Beginners', 'Documentary', 'Cinematic'],
  DIY: ['Beginners', 'Makers', 'Homeowners'],
  'Home Improvement': ['Beginners', 'New Homeowners', 'Renters'],
  Gardening: ['Beginners', 'Indoor Gardening', 'Vegetable Gardening'],
  'Interior Design': ['Beginners', 'Minimalist', 'Modern'],
  Parenting: ['New Parents', 'Moms', 'Dads', 'Parents of Teens'],
  Pregnancy: ['Expecting Moms', 'New Parents'],
  'Family Life': ['Parents', 'Kids', 'Caregivers'],
  'Kids Education': ['Parents', 'Teachers', 'Homeschoolers'],
  Pets: ['Beginners', 'Dog Owners', 'Cat Owners'],
  'Dog Training': ['Beginners', 'Puppy Owners', 'Rescue Owners'],
  'Cat Care': ['Beginners', 'Multi-Cat Owners'],
  Cars: ['Beginners', 'Car Enthusiasts', 'Detailers'],
  Motorcycles: ['Beginners', 'Riders', 'Track Enthusiasts'],
  'Car Detailing': ['Beginners', 'DIYers', 'Pros'],
  Outdoors: ['Beginners', 'Hikers', 'Campers'],
  Camping: ['Beginners', 'Backpackers', 'Car Campers'],
  Fishing: ['Beginners', 'Fly Fishers', 'Saltwater Fishers'],
  Hiking: ['Beginners', 'Trail Runners', 'Backpackers'],
  Books: ['Beginners', 'Fiction Lovers', 'Non-Fiction'],
  Movies: ['Beginners', 'Cinephiles', 'Reviewers'],
  Anime: ['Beginners', 'Fans', 'Collectors'],
  Comics: ['Beginners', 'Marvel Fans', 'DC Fans'],
  Art: ['Beginners', 'Illustrators', 'Painters'],
  Drawing: ['Beginners', 'Intermediate', 'Advanced'],
  Painting: ['Beginners', 'Intermediate', 'Advanced'],
  'Graphic Design': ['Beginners', 'Freelancers', 'Brand Designers'],
  'UI/UX': ['Beginners', 'Designers', 'Product Managers'],
  Marketing: ['Beginners', 'Social Media Managers', 'Growth Marketers'],
  'Digital Marketing': ['Beginners', 'Content Creators', 'Ads Managers'],
  Sales: ['Beginners', 'SDRs', 'Account Executives'],
  Freelancing: ['Beginners', 'Designers', 'Developers', 'Writers'],
  'Remote Work': ['Beginners', 'Managers', 'Freelancers'],
  Entrepreneurship: ['Beginners', 'Startup Founders', 'Small Business Owners'],
  History: ['Beginners', 'Students', 'History Buffs'],
  Space: ['Beginners', 'Astronomy Fans', 'Sci-Fi Fans'],
  'Science Explained': ['Beginners', 'Students', 'Curious Minds']
};

const IdeationFormPremium = () => {
  const [niche, setNiche] = useState('');
  const [audience, setAudience] = useState('');
  const [customNiche, setCustomNiche] = useState('');
  const [customAudience, setCustomAudience] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ideas, setIdeas] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);

  const handleGenerate = () => {
    if (!niche) {
      alert('Please select your niche.');
      return;
    }
    if (loading) return;
    setLoading(true);
    setProgress(0);
    setIdeas([]);
    setSelectedIdea(null);

    const finalNiche = niche === 'Custom' ? customNiche : niche;
    const finalAudience = audience === 'Custom' ? customAudience : audience;

    const interval = setInterval(() => {
      setProgress((prev) => {
        const increment = Math.floor(Math.random() * 12) + 4; // 4-15%
        const next = Math.min(prev + increment, 100);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            setIdeas(generateIdeas(finalNiche, finalAudience));
          }, 500);
        }
        return next;
      });
    }, 300);
  };

  const handleIdeaClick = (idea) => {
    setSelectedIdea(idea);
  };

  const closeModal = () => {
    setSelectedIdea(null);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated background elements */}
      <div style={{
        position: 'absolute',
        width: '200px',
        height: '200px',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '50%',
        top: '10%',
        left: '10%',
        animation: 'float 6s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        width: '150px',
        height: '150px',
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: '50%',
        top: '70%',
        right: '15%',
        animation: 'float 8s ease-in-out infinite reverse'
      }} />
      <div style={{
        position: 'absolute',
        width: '100px',
        height: '100px',
        background: 'rgba(255, 255, 255, 0.06)',
        borderRadius: '50%',
        bottom: '20%',
        left: '20%',
        animation: 'float 10s ease-in-out infinite'
      }} />
      
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
          }
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 20px rgba(102, 126, 234, 0.5); }
            50% { box-shadow: 0 0 30px rgba(118, 75, 162, 0.8), 0 0 40px rgba(102, 126, 234, 0.3); }
          }
          @keyframes spin { to { transform: rotate(360deg); } }
        `}
      </style>
      
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRadius: '32px',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.2)',
        padding: '64px',
        maxWidth: '700px',
        width: '100%',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        animation: 'glow 4s ease-in-out infinite',
        position: 'relative',
        zIndex: 1
      }}>
        <div style={{
          position: 'absolute',
          top: '-2px',
          left: '-2px',
          right: '-2px',
          bottom: '-2px',
          background: 'linear-gradient(45deg, #667eea, #764ba2, #f093fb, #f5576c)',
          borderRadius: '34px',
          zIndex: -1,
          opacity: 0.7,
          filter: 'blur(20px)'
        }} />
        
        <h1 style={{
          fontSize: '72px',
          fontWeight: '800',
          textAlign: 'center',
          marginBottom: '16px',
          background: 'linear-gradient(45deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
        }}>
          YouTube Ideation
        </h1>
        <p style={{
          fontSize: '24px',
          textAlign: 'center',
          color: '#6b7280',
          marginBottom: '48px',
          fontWeight: '300'
        }}>
          AI-Powered Content Creation Assistant
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <div style={{ position: 'relative' }}>
            <label htmlFor="niche" style={{
              display: 'block',
              fontSize: '20px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '12px',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Channel Niche
            </label>
            <select
              id="niche"
              value={niche}
              onChange={(e) => {
                const next = e.target.value;
                setNiche(next);
                if (next !== 'Custom' && audience && !((NICHE_AUDIENCES[next] || GLOBAL_AUDIENCES).includes(audience) || audience === 'Custom')) {
                  setAudience('');
                }
              }}
              style={{
                display: 'block',
                width: '100%',
                padding: '20px 24px',
                border: '2px solid #e5e7eb',
                borderRadius: '16px',
                fontSize: '18px',
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                outline: 'none'
              }}
            >
              <option value="" disabled>Select your niche</option>
              {PREMADE_NICHES.map(n => <option key={n} value={n}>{n}</option>)}
              <option value="Custom">Custom</option>
            </select>
            {niche === 'Custom' && (
              <input
                type="text"
                value={customNiche}
                onChange={(e) => setCustomNiche(e.target.value)}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '20px 24px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '16px',
                  fontSize: '18px',
                  background: 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  outline: 'none',
                  marginTop: '12px'
                }}
                placeholder="Enter your custom niche"
              />
            )}
          </div>
          
          <div style={{ position: 'relative' }}>
            <label htmlFor="audience" style={{
              display: 'block',
              fontSize: '20px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '12px',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Target Audience
            </label>
            {(() => {
              const availableAudiences = niche && niche !== 'Custom' ? (NICHE_AUDIENCES[niche] || GLOBAL_AUDIENCES) : GLOBAL_AUDIENCES;
              return (
                <select
                  id="audience"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '20px 24px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '16px',
                    fontSize: '18px',
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                >
                  <option value="" disabled>Select an audience</option>
                  {availableAudiences.map(a => <option key={a} value={a}>{a}</option>)}
                  <option value="Custom">Custom</option>
                </select>
              );
            })()}
            {audience === 'Custom' && (
              <input
                type="text"
                value={customAudience}
                onChange={(e) => setCustomAudience(e.target.value)}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '20px 24px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '16px',
                  fontSize: '18px',
                  background: 'rgba(255, 255, 255, 0.8)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.3s ease',
                  outline: 'none',
                  marginTop: '12px'
                }}
                placeholder="Enter your custom audience"
              />
            )}
          </div>
          
          <div style={{ position: 'relative' }}>
            <label htmlFor="language" style={{
              display: 'block',
              fontSize: '20px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '12px',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              Language
            </label>
            <input
              type="text"
              id="language"
              value="English"
              disabled
              style={{
                display: 'block',
                width: '100%',
                padding: '20px 24px',
                border: '2px solid #e5e7eb',
                borderRadius: '16px',
                fontSize: '18px',
                background: 'rgba(243, 244, 246, 0.8)',
                color: '#6b7280',
                cursor: 'not-allowed'
              }}
            />
          </div>
        </div>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: '48px'
        }}>
          <button
            onClick={handleGenerate}
            disabled={loading}
            style={{
              padding: '20px 48px',
              border: 'none',
              borderRadius: '24px',
              fontSize: '20px',
              fontWeight: '700',
              color: 'white',
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
              transition: 'all 0.3s ease',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              position: 'relative',
              overflow: 'hidden',
              opacity: loading ? 0.9 : 1,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px'
            }}
            onMouseOver={(e) => {
              if (loading) return;
              e.target.style.transform = 'translateY(-4px) scale(1.02)';
              e.target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.4)';
            }}
            onMouseOut={(e) => {
              if (loading) return;
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
            }}
          >
            {loading && (
              <span style={{
                width: '16px',
                height: '16px',
                border: '2px solid rgba(255, 255, 255, 0.6)',
                borderTopColor: 'white',
                borderRadius: '50%',
                display: 'inline-block',
                animation: 'spin 0.8s linear infinite'
              }} />
            )}
            <span style={{ position: 'relative', zIndex: 1 }}>
              {loading ? 'Generating…' : 'Generate Ideas ✨'}
            </span>
            {loading && (
              <span style={{
                fontSize: '12px',
                fontWeight: '700',
                opacity: 0.95
              }}>
                {progress}%
              </span>
            )}
            <div style={{
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
              transition: 'left 0.6s ease'
            }}
            onMouseOver={(e) => e.target.style.left = '100%'}
            onMouseOut={(e) => e.target.style.left = '-100%'}
            />
          </button>
        </div>
        {ideas.length > 0 && (
          <div style={{ marginTop: '40px' }}>
            <h2 style={{
              fontSize: '26px',
              fontWeight: '800',
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '16px'
            }}>Top 5 Ideas</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '14px' }}>
              {ideas.map((idea, idx) => (
                <li key={idea.id} onClick={() => handleIdeaClick(idea)} style={{
                  padding: '16px 18px',
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.08)',
                  border: '1px solid rgba(229,231,235,0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                  <span style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    color: 'white',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: '800',
                    boxShadow: '0 6px 12px rgba(102,126,234,0.3)'
                  }}>{idx + 1}</span>
                  <span style={{ fontSize: '16px', color: '#374151' }}>{idea.title}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {selectedIdea && (
        <div onClick={closeModal} style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: 'rgba(255, 255, 255, 0.9)',
            borderRadius: '24px',
            padding: '40px',
            width: '90%',
            maxWidth: '700px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <h3 style={{
              fontSize: '28px',
              fontWeight: '700',
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginTop: 0,
              marginBottom: '16px'
            }}>{selectedIdea.title}</h3>
            <p style={{ fontSize: '16px', color: '#4b5563', lineHeight: 1.6, margin: '0 0 24px 0' }}><strong>Concept:</strong> {selectedIdea.concept}</p>
            <p style={{ fontSize: '16px', color: '#4b5563', lineHeight: 1.6, margin: '0 0 24px 0' }}><strong>YouTube Description:</strong> {selectedIdea.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              <strong style={{ color: '#374151' }}>Tags:</strong>
              {selectedIdea.tags.map(tag => (
                <span key={tag} style={{
                  background: 'rgba(102, 126, 234, 0.1)',
                  color: '#667eea',
                  padding: '6px 12px',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>#{tag}</span>
              ))}
            </div>
            <button onClick={closeModal} style={{
              marginTop: '32px',
              padding: '12px 24px',
              border: 'none',
              borderRadius: '12px',
              background: 'linear-gradient(45deg, #667eea, #764ba2)',
              color: 'white',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
              transition: 'all 0.3s ease'
            }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IdeationFormPremium;