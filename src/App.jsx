import React, { useState, useEffect } from 'react';

// The main App component
export default function App() {
  const [apiKey, setApiKey] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filterChannels, setFilterChannels] = useState('');
  const [filterTopics, setFilterTopics] = useState('');

  // The base URL for the YouTube Data API v3
  const YOUTUBE_API_BASE_URL = 'https://www.googleapis.com/youtube/v3/search';

  // Fetches videos from the YouTube API based on the search term and filters
  const fetchVideos = async () => {
    if (!apiKey) {
      setError('Please enter a valid YouTube Data API key.');
      return;
    }
    setLoading(true);
    setError(null);

    // Combine all search and filter terms into a single query string for the API.
    // The API's `q` parameter is a general search term, so we'll combine everything here.
    const combinedQuery = [searchTerm, filterChannels, filterTopics]
      .filter(Boolean) // Remove any empty strings
      .join(' '); // Join with a space to create a single query string

    if (!combinedQuery.trim()) {
      setError('Please enter a search term, channel, or topic to search.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${YOUTUBE_API_BASE_URL}?part=snippet&q=${encodeURIComponent(combinedQuery)}&type=video&key=${apiKey}&maxResults=50`);
      
      // Handle non-200 responses
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to fetch videos. Check your API key or network connection.');
      }
      
      const data = await response.json();
      setVideos(data.items);
    } catch (err) {
      setError(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const css = `
    .app-container {
      min-height: 100vh;
      background-color: #f3f4f6;
      padding: 1rem; /* Adjust padding for full-width layout */
      font-family: 'Inter', sans-serif;
    }
    
    .main-content {
      width: 100%; /* Make content full-width */
      max-width: 72rem; /* Re-add max-width to center content */
      margin: 0 auto;
      background-color: #fff;
      padding: 2rem;
      border-radius: 1rem;
      box-sizing: border-box; /* Ensures padding is included in the element's total width */
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }

    .title {
      font-size: 1.875rem;
      font-weight: 800;
      text-align: center;
      color: #1f2937;
      margin-bottom: 1.5rem;
    }

    .subtitle {
      text-align: center;
      color: #4b5563;
      margin-bottom: 2rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-label {
      display: block;
      color: #374151;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }

    .form-input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #d1d5db;
      border-radius: 0.5rem;
      transition: box-shadow 0.2s ease-in-out;
    }

    .form-input:focus {
      outline: none;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.5); /* blue-500 equivalent */
    }

    .input-help-text {
      font-size: 0.875rem;
      color: #6b7280;
      margin-top: 0.5rem;
    }

    .search-card {
      margin-bottom: 1.5rem;
      padding: 1rem;
      background-color: #f9fafb;
      border-radius: 0.5rem;
      border: 1px solid #e5e7eb;
    }

    .search-card-title {
      font-size: 1.125rem;
      font-weight: 700;
      color: #374151;
      margin-bottom: 1rem;
    }

    .search-input-group {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .search-button {
      width: 100%;
      padding: 0.75rem;
      border-radius: 0.5rem;
      color: #fff;
      font-weight: 700;
      transition: background-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
      margin-top: 0.5rem;
      background-color: #2563eb;
    }

    .search-button:hover {
      background-color: #1d4ed8;
    }
    
    .search-button:focus {
      outline: none;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.5);
    }

    .search-button:disabled {
      background-color: #9ca3af;
      cursor: not-allowed;
    }

    .error-alert {
      background-color: #fef2f2;
      border: 1px solid #fca5a5;
      color: #b91c1c;
      padding: 1rem;
      border-radius: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .error-alert p {
      margin: 0;
    }

    .video-grid {
      display: grid;
      grid-template-columns: repeat(1, minmax(0, 1fr));
      gap: 1.5rem;
    }

    @media (min-width: 640px) {
      .video-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (min-width: 1024px) {
      .video-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .video-card {
      display: block;
      background-color: #f9fafb;
      padding: 1rem;
      border-radius: 0.75rem;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      transition: box-shadow 0.3s ease-in-out;
      text-decoration: none;
    }

    .video-card:hover {
      box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }
    
    .video-thumbnail {
      width: 100%;
      height: 12rem;
      object-fit: cover;
      border-radius: 0.75rem;
      margin-bottom: 1rem;
    }

    .video-title {
      font-size: 1.125rem;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 0.5rem;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .video-channel {
      font-size: 0.875rem;
      color: #6b7280;
      margin-bottom: 0.5rem;
    }

    .video-description {
      color: #4b5563;
      font-size: 0.875rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `;

  return (
    <div className="app-container">
      <style>{css}</style>
      <div className="main-content">
        <h1 className="title">Focused YouTube Client App</h1>
        <p className="subtitle">
          Enter your YouTube Data API v3 key to get started. You can then search for videos and apply filters.
        </p>

        {/* API Key Input Section */}
        <div className="form-group">
          <label htmlFor="api-key" className="form-label">
            Your YouTube API Key:
          </label>
          <input
            id="api-key"
            type="text"
            className="form-input"
            placeholder="Enter your API key here..."
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />
          <p className="input-help-text">
            Don't have a key? Learn how to get one from the <a href="https://developers.google.com/youtube/v3/getting-started" target="_blank" rel="noopener noreferrer">YouTube Data API v3 documentation</a>.
          </p>
        </div>

        {/* Combined Search & Filter Section with Search Button */}
        <div className="search-card">
          <h2 className="search-card-title">Search & Filters</h2>
          <div className="search-input-group">
            <div>
              <label htmlFor="search-term" className="form-label">
                Search for videos:
              </label>
              <input
                id="search-term"
                type="text"
                className="form-input"
                placeholder="e.g., 'React tutorials'"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && fetchVideos()}
              />
            </div>
            <div>
              <label htmlFor="filter-channels" className="form-label">
                Filter by Channels (comma-separated):
              </label>
              <input
                id="filter-channels"
                type="text"
                className="form-input"
                placeholder="e.g., 'freeCodeCamp, The Coding Train'"
                value={filterChannels}
                onChange={(e) => setFilterChannels(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="filter-topics" className="form-label">
                Filter by Keywords (comma-separated):
              </label>
              <input
                id="filter-topics"
                type="text"
                className="form-input"
                placeholder="e.g., 'tutorial, project, framework'"
                value={filterTopics}
                onChange={(e) => setFilterTopics(e.target.value)}
              />
            </div>
            <button
              onClick={fetchVideos}
              className="search-button"
              disabled={!apiKey || loading || (!searchTerm && !filterChannels && !filterTopics)}
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>

        {/* Status and Error Messages */}
        {error && (
          <div className="error-alert">
            <p className="font-bold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {/* Video List */}
        <div className="video-grid">
          {videos.length > 0 ? (
            videos.map((video) => (
              <a
                key={video.id.videoId}
                href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="video-card"
              >
                <img
                  src={video.snippet.thumbnails.high.url}
                  alt={video.snippet.title}
                  className="video-thumbnail"
                />
                <h3 className="video-title">
                  {video.snippet.title}
                </h3>
                <p className="video-channel">
                  {video.snippet.channelTitle}
                </p>
                <p className="video-description">
                  {video.snippet.description}
                </p>
              </a>
            ))
          ) : (
            <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#6b7280' }}>
              {loading ? 'Fetching videos...' : 'No videos found. Try a different search term or check your filters.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
