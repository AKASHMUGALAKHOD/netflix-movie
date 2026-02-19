import React, { useState, useEffect } from 'react';
import Banner from '../components/Banner';
import Row from '../components/Row';
import { moviesAPI } from '../services/api';

const Home = () => {
  const [movies, setMovies] = useState({
    newThisWeek: [],
    trending: [],
    topRated: [],
    popular: [],
    upcoming: []
  });
  const [loading, setLoading] = useState({
    newThisWeek: true,
    trending: true,
    topRated: true,
    popular: true,
    upcoming: true
  });

  useEffect(() => {
    const fetchMovies = async () => {
      // Fetch all movie categories in parallel
      const fetchNewThisWeek = async () => {
        try {
          const response = await moviesAPI.getPopular();
          // Use a different slice for "New this week"
          setMovies(prev => ({ ...prev, newThisWeek: response.data.results.slice(0, 10) }));
        } catch (err) {
          console.error('Error fetching new this week:', err);
        } finally {
          setLoading(prev => ({ ...prev, newThisWeek: false }));
        }
      };

      const fetchTrending = async () => {
        try {
          const response = await moviesAPI.getTrending();
          setMovies(prev => ({ ...prev, trending: response.data.results }));
        } catch (err) {
          console.error('Error fetching trending:', err);
        } finally {
          setLoading(prev => ({ ...prev, trending: false }));
        }
      };

      const fetchTopRated = async () => {
        try {
          const response = await moviesAPI.getTopRated();
          setMovies(prev => ({ ...prev, topRated: response.data.results }));
        } catch (err) {
          console.error('Error fetching top rated:', err);
        } finally {
          setLoading(prev => ({ ...prev, topRated: false }));
        }
      };

      const fetchPopular = async () => {
        try {
          const response = await moviesAPI.getPopular();
          setMovies(prev => ({ ...prev, popular: response.data.results.slice(10, 20) }));
        } catch (err) {
          console.error('Error fetching popular:', err);
        } finally {
          setLoading(prev => ({ ...prev, popular: false }));
        }
      };

      const fetchUpcoming = async () => {
        try {
          const response = await moviesAPI.getUpcoming();
          setMovies(prev => ({ ...prev, upcoming: response.data.results }));
        } catch (err) {
          console.error('Error fetching upcoming:', err);
        } finally {
          setLoading(prev => ({ ...prev, upcoming: false }));
        }
      };

      fetchNewThisWeek();
      fetchTrending();
      fetchTopRated();
      fetchPopular();
      fetchUpcoming();
    };

    fetchMovies();
  }, []);

  return (
    <div className="bg-netflix-black min-h-screen">
      {/* Hero Banner */}
      <Banner />

      {/* Movie Rows */}
      <div className="pb-12 -mt-24 relative z-10">
        <Row 
          title="New this week" 
          movies={movies.newThisWeek} 
          loading={loading.newThisWeek} 
        />
        
        <Row 
          title="Trending Now" 
          movies={movies.trending} 
          loading={loading.trending} 
        />
        
        <Row 
          title="Top Rated" 
          movies={movies.topRated} 
          loading={loading.topRated} 
        />
        
        <Row 
          title="Popular" 
          movies={movies.popular} 
          loading={loading.popular} 
        />
        
        <Row 
          title="Upcoming" 
          movies={movies.upcoming} 
          loading={loading.upcoming} 
        />
      </div>

      {/* Footer */}
      <footer className="bg-netflix-black border-t border-gray-800 py-12 px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-gray-500 text-sm mb-4">
            Questions? Call 1-800-123-4567
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-500">
            <a href="#" className="hover:underline">FAQ</a>
            <a href="#" className="hover:underline">Help Center</a>
            <a href="#" className="hover:underline">Account</a>
            <a href="#" className="hover:underline">Media Center</a>
            <a href="#" className="hover:underline">Investor Relations</a>
            <a href="#" className="hover:underline">Jobs</a>
            <a href="#" className="hover:underline">Ways to Watch</a>
            <a href="#" className="hover:underline">Terms of Use</a>
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Cookie Preferences</a>
            <a href="#" className="hover:underline">Corporate Information</a>
            <a href="#" className="hover:underline">Contact Us</a>
          </div>
          <p className="text-gray-600 text-xs mt-8">
            Netflix Clone Pro - Built for educational purposes
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
