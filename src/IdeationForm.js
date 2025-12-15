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

const IdeationForm = () => {
  const [niche, setNiche] = useState('');
  const [audience, setAudience] = useState('');
  const [customNiche, setCustomNiche] = useState('');
  const [customAudience, setCustomAudience] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ideas, setIdeas] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);
const [usedIdeaIds, setUsedIdeaIds] = useState(new Set());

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
      padding: '16px'
    }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '24px',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
        padding: '48px',
        maxWidth: '600px',
        width: '100%',
        border: '4px solid transparent',
        backgroundImage: 'linear-gradient(white, white), linear-gradient(45deg, #f093fb 0%, #f5576c 100%)',
        backgroundOrigin: 'border-box',
        backgroundClip: 'content-box, border-box'
      }}>
        <h1 style={{
          fontSize: '64px',
          fontWeight: '800',
          textAlign: 'center',
          marginBottom: '48px',
          color: '#1f2937',
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.1)'
        }}>
          YouTube Ideation Assistant
        </h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div>
            <label htmlFor="niche" style={{
              display: 'block',
              fontSize: '28px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '12px',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.05)'
            }}>
              Channel Niche
            </label>
            <select
              id="niche"
              value={niche}
              onChange={(e) => {
                const next = e.target.value;
                setNiche(next);
                // Reset audience if it no longer applies
                if (next !== 'Custom' && audience && !((NICHE_AUDIENCES[next] || GLOBAL_AUDIENCES).includes(audience) || audience === 'Custom')) {
                  setAudience('');
                }
              }}
              style={{
                display: 'block',
                width: '100%',
                padding: '16px 20px',
                border: '3px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '20px',
                transition: 'border-color 0.3s ease',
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
                  padding: '16px 20px',
                  border: '3px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '20px',
                  marginTop: '12px',
                  transition: 'border-color 0.3s ease',
                  outline: 'none'
                }}
                placeholder="Enter your custom niche"
              />
            )}
          </div>
          <div>
            <label htmlFor="audience" style={{
              display: 'block',
              fontSize: '28px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '12px',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.05)'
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
                    padding: '16px 20px',
                    border: '3px solid #e5e7eb',
                    borderRadius: '12px',
                    fontSize: '20px',
                    transition: 'border-color 0.3s ease',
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
                  padding: '16px 20px',
                  border: '3px solid #e5e7eb',
                  borderRadius: '12px',
                  fontSize: '20px',
                  marginTop: '12px',
                  transition: 'border-color 0.3s ease',
                  outline: 'none'
                }}
                placeholder="Enter your custom audience"
              />
            )}
          </div>
          <div>
            <label htmlFor="language" style={{
              display: 'block',
              fontSize: '28px',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '12px',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.05)'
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
                padding: '16px 20px',
                border: '3px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '20px',
                backgroundColor: '#f3f4f6',
                color: '#6b7280'
              }}
            />
          </div>
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginTop: '48px'
        }}>
          <button
            onClick={handleGenerate}
            disabled={loading}
            style={{
              padding: '16px 32px',
              border: 'none',
              borderRadius: '12px',
              fontSize: '20px',
              fontWeight: '600',
              color: 'white',
              background: 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
              transition: 'all 0.3s ease',
              opacity: loading ? 0.85 : 1,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px'
            }}
            onMouseOver={(e) => {
              if (loading) return;
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
            }}
            onMouseOut={(e) => {
              if (loading) return;
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
            }}
          >
            {loading && (
              <span style={{
                width: '16px',
                height: '16px',
                border: '2px solid rgba(255, 255, 255, 0.5)',
                borderTopColor: 'white',
                borderRadius: '50%',
                display: 'inline-block',
                animation: 'spin 0.8s linear infinite'
              }} />
            )}
            <span>{loading ? 'Generating…' : 'Generate Ideas'}</span>
            {loading && (
              <span style={{
                fontSize: '12px',
                fontWeight: '600',
                opacity: 0.9
              }}>
                {progress}%
              </span>
            )}
          </button>
        </div>
        {ideas.length > 0 && (
          <div style={{ marginTop: '32px' }}>
            <h2 style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '12px'
            }}>Top 5 Ideas</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '12px' }}>
              {ideas.map((idea, idx) => (
                <li key={idea.id} onClick={() => handleIdeaClick(idea)} style={{
                  padding: '12px 16px',
                  border: '2px solid #e5e7eb',
                  borderRadius: '12px',
                  backgroundColor: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }} onMouseOver={(e) => e.currentTarget.style.borderColor = '#3b82f6'} onMouseOut={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}>
                  <span style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: 'linear-gradient(45deg, #f093fb, #f5576c)',
                    color: 'white',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: '700'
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
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: 'white',
            borderRadius: '24px',
            padding: '40px',
            width: '90%',
            maxWidth: '700px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            border: '3px solid #e5e7eb'
          }}>
            <h3 style={{ fontSize: '28px', fontWeight: '700', color: '#1f2937', marginTop: 0, marginBottom: '16px' }}>{selectedIdea.title}</h3>
            <p style={{ fontSize: '16px', color: '#4b5563', lineHeight: 1.6, margin: '0 0 24px 0' }}><strong>Concept:</strong> {selectedIdea.concept}</p>
            <p style={{ fontSize: '16px', color: '#4b5563', lineHeight: 1.6, margin: '0 0 24px 0' }}><strong>YouTube Description:</strong> {selectedIdea.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <strong>Tags:</strong>
              {selectedIdea.tags.map(tag => (
                <span key={tag} style={{
                  background: '#f3f4f6',
                  color: '#4b5563',
                  padding: '4px 10px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>#{tag}</span>
              ))}
            </div>
            <button onClick={closeModal} style={{
              marginTop: '32px',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '8px',
              background: '#374151',
              color: 'white',
              fontSize: '16px',
              cursor: 'pointer'
            }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IdeationForm;