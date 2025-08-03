import React, { useState, useMemo } from "react";
import { createRoot } from "react-dom/client";

// --- MOCK DATA ---
const artists = [
  { id: 1, name: "Stellardrone", image: "https://picsum.photos/seed/a1/200" },
  { id: 2, name: "Carbon Based Lifeforms", image: "https://picsum.photos/seed/a2/200" },
  { id: 3, name: "Tycho", image: "https://picsum.photos/seed/a3/200" },
  { id: 4, name: "Boards of Canada", image: "https://picsum.photos/seed/a4/200" },
];

const albums = [
  { id: 1, name: "Light Years", artistId: 1, image: "https://picsum.photos/seed/b1/200" },
  { id: 2, name: "Interloper", artistId: 2, image: "https://picsum.photos/seed/b2/200" },
  { id: 3, name: "Dive", artistId: 3, image: "https://picsum.photos/seed/b3/200" },
  { id: 4, name: "Music Has the Right to Children", artistId: 4, image: "https://picsum.photos/seed/b4/200" },
  { id: 5, name: "Echoes", artistId: 1, image: "https://picsum.photos/seed/b5/200" },
  { id: 6, name: "World of Sleepers", artistId: 2, image: "https://picsum.photos/seed/b6/200" },
];

const songs = [
  { id: 1, title: "Red Giant", artistId: 1, albumId: 1, duration: 354, dateAdded: "2023-10-26" },
  { id: 2, title: "Airglow", artistId: 1, albumId: 1, duration: 380, dateAdded: "2023-10-26" },
  { id: 3, title: "Photosynthesis", artistId: 2, albumId: 2, duration: 400, dateAdded: "2023-09-15" },
  { id: 4, title: "A Walk", artistId: 3, albumId: 3, duration: 316, dateAdded: "2023-08-01" },
  { id: 5, title: "Dayvan Cowboy", artistId: 4, albumId: 4, duration: 300, dateAdded: "2023-07-20" },
  { id: 6, title: "Eternity", artistId: 1, albumId: 5, duration: 420, dateAdded: "2023-11-05" },
  { id: 7, title: "Central Plain", artistId: 2, albumId: 6, duration: 450, dateAdded: "2023-06-11" },
  { id: 8, title: "Awake", artistId: 3, albumId: 3, duration: 283, dateAdded: "2023-08-01" },
  { id: 9, title: "Roygbiv", artistId: 4, albumId: 4, duration: 152, dateAdded: "2023-07-20" },
  { id: 10, title: "The Zone", artistId: 1, albumId: 1, duration: 365, dateAdded: "2023-10-26" },
  { id: 11, title: "MOS 6581", artistId: 2, albumId: 2, duration: 391, dateAdded: "2023-09-15" },
  { id: 12, title: "Coastal Brake", artistId: 3, albumId: 3, duration: 335, dateAdded: "2023-08-01" },
];

const playlists = [
    { id: 1, name: "Ambient Focus", songCount: 8, image: "https://picsum.photos/seed/p1/200" },
    { id: 2, name: "Late Night Drive", songCount: 12, image: "https://picsum.photos/seed/p2/200" },
    { id: 3, name: "IDM Classics", songCount: 25, image: "https://picsum.photos/seed/p3/200" },
    { id: 4, name: "Chillwave Vibes", songCount: 15, image: "https://picsum.photos/seed/p4/200" },
]

// --- UTILITY FUNCTIONS ---
const formatDuration = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

// --- ICON COMPONENTS ---
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const GridIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;
const ListIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>;
const HeartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>;

// --- TYPES ---
type ViewMode = "grid" | "list";
type ActiveTab = "Playlists" | "Songs" | "Albums" | "Artists";
type SortOption = "title" | "artist" | "album" | "dateAdded";

// --- COMPONENTS ---
const App = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>("Songs");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("dateAdded");

  const songData = useMemo(() => {
    return songs.map(song => {
        const artist = artists.find(a => a.id === song.artistId);
        const album = albums.find(a => a.id === song.albumId);
        return { ...song, artistName: artist?.name || 'Unknown', albumName: album?.name || 'Unknown', albumImage: album?.image || '' };
    });
  }, []);

  const filteredAndSortedSongs = useMemo(() => {
    return songData
      .filter(song =>
        song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.artistName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.albumName.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .sort((a, b) => {
        if (sortOption === 'dateAdded') return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
        if (sortOption === 'title') return a.title.localeCompare(b.title);
        if (sortOption === 'artist') return a.artistName.localeCompare(b.artistName);
        if (sortOption === 'album') return a.albumName.localeCompare(b.albumName);
        return 0;
      });
  }, [songData, searchQuery, sortOption]);

  const filteredAlbums = useMemo(() => {
    return albums.filter(album => album.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [albums, searchQuery]);

  const filteredArtists = useMemo(() => {
    return artists.filter(artist => artist.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [artists, searchQuery]);
  
  const filteredPlaylists = useMemo(() => {
    return playlists.filter(playlist => playlist.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [playlists, searchQuery]);


  const renderContent = () => {
    switch (activeTab) {
      case "Playlists":
        if(filteredPlaylists.length === 0) return <NoResults query={searchQuery}/>
        return (
          <div className="grid-view">
            {filteredPlaylists.map(playlist => (
              <div className="card" key={playlist.id}>
                <img src={playlist.image} alt={playlist.name} className="card-image" />
                <div className="card-title">{playlist.name}</div>
                <div className="card-subtitle">{playlist.songCount} songs</div>
              </div>
            ))}
          </div>
        );
      case "Albums":
        if(filteredAlbums.length === 0) return <NoResults query={searchQuery}/>
        return (
          <div className="grid-view">
            {filteredAlbums.map(album => {
              const artist = artists.find(a => a.id === album.artistId);
              return (
                <div className="card" key={album.id}>
                  <img src={album.image} alt={album.name} className="card-image" />
                  <div className="card-title">{album.name}</div>
                  <div className="card-subtitle">{artist?.name}</div>
                </div>
              );
            })}
          </div>
        );
      case "Artists":
        if(filteredArtists.length === 0) return <NoResults query={searchQuery}/>
        return (
            <div className="grid-view">
                {filteredArtists.map(artist => (
                    <div className="card" key={artist.id}>
                        <img src={artist.image} alt={artist.name} className="card-image" style={{borderRadius: '50%'}}/>
                        <div className="card-title">{artist.name}</div>
                        <div className="card-subtitle">Artist</div>
                    </div>
                ))}
            </div>
        );
      case "Songs":
      default:
        if (filteredAndSortedSongs.length === 0) return <NoResults query={searchQuery} />;
        return (
            <div className="list-view">
                <div className="list-header">
                    <div>#</div>
                    <div className="list-header-title">Title</div>
                    <div className="list-header-album">Album</div>
                    <div className="list-header-date">Date Added</div>
                    <div>Duration</div>
                    <div></div>
                </div>
                {filteredAndSortedSongs.map((song, index) => (
                    <div className="list-item" key={song.id}>
                        <div>{index + 1}</div>
                        <div className="list-item-title-group">
                          <img src={song.albumImage} alt={song.albumName} className="list-item-cover" />
                          <div>
                            <div className="list-item-title">{song.title}</div>
                            <div className="list-item-artist">{song.artistName}</div>
                          </div>
                        </div>
                        <div className="list-item-album">{song.albumName}</div>
                        <div className="list-item-date">{song.dateAdded}</div>
                        <div className="list-item-duration">{formatDuration(song.duration)}</div>
                        <div className="list-item-actions">
                            <button aria-label="Add to favorites"><HeartIcon /></button>
                        </div>
                    </div>
                ))}
            </div>
        );
    }
  };
  
  const TABS: ActiveTab[] = ["Playlists", "Songs", "Albums", "Artists"];

  return (
    <div className="library-container">
      <header className="library-header">
        <h1>Library</h1>
        <nav className="tabs" aria-label="Library sections">
            {TABS.map(tabName => (
                 <button 
                    key={tabName} 
                    className={`tab ${activeTab === tabName ? 'active' : ''}`}
                    onClick={() => setActiveTab(tabName)}
                    aria-current={activeTab === tabName}
                >
                    {tabName}
                </button>
            ))}
        </nav>
      </header>

      <div className="library-controls">
        <div className="search-bar">
            <SearchIcon />
            <input type="search" placeholder={`Search in ${activeTab}...`} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        </div>
        <div className="control-group">
            {activeTab === 'Songs' && (
                <select value={sortOption} onChange={e => setSortOption(e.target.value as SortOption)} aria-label="Sort songs by">
                    <option value="dateAdded">Date Added</option>
                    <option value="title">Title</option>
                    <option value="artist">Artist</option>
                    <option value="album">Album</option>
                </select>
            )}
             {/* The view toggle is only relevant for songs in this design, but could be expanded */}
            {/* 
            <div className="view-toggle">
                <button onClick={() => setViewMode('list')} className={viewMode === 'list' ? 'active' : ''} aria-label="List view">
                    <ListIcon />
                </button>
                <button onClick={() => setViewMode('grid')} className={viewMode === 'grid' ? 'active' : ''} aria-label="Grid view">
                    <GridIcon />
                </button>
            </div> 
            */}
        </div>
      </div>

      <main className="library-content" tabIndex={-1}>
        {renderContent()}
      </main>
    </div>
  );
};

const NoResults = ({ query }: { query: string }) => (
    <div className="no-results">
        <h2>No results found for "{query}"</h2>
        <p>Please try a different search term.</p>
    </div>
);


const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
