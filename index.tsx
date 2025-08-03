import React, { FC, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { FaMusic } from 'react-icons/fa';
import { AiFillHome } from 'react-icons/ai';
import { BiSearch } from 'react-icons/bi';
import { MdBarChart, MdLibraryMusic } from 'react-icons/md';
// --- DUMMY DATA ---
const featuredPlaylists = [
    {
      id: 1,
      title: 'ADELE',
      description: 'Relax and unwind with these laid-back tracks.',
      imageUrl: '/assets/img/Adele.jpg',
    },
    {
      id: 2,
      title: 'SƠN TÙNG MTP',
      description: 'Instrumental beats to help you concentrate.',
      imageUrl: '/assets/img/mtp.jpg',
    },
    {
      id: 3,
      title: 'BIG BANG',
      description: 'High-energy anthems to power your workout.',
      imageUrl: '/assets/img/BigBang.jpg',
    },
    {
      id: 4,
      title: "G-DRAGON",
      description: 'The biggest hits from the decade of excess.',
      imageUrl: '/assets/img/GD.jpg',
    },
    {
      id: 5,
      title: 'TAYLOR SWIFT',
      description: 'The most popular pop tracks on the charts.',
      imageUrl: '/assets/img/Taylor.jpg',
    },
    {
        id: 6,
        title: 'ĐEN VÂU',
        description: 'High-energy anthems to power your workout.',
        imageUrl: '/assets/img/denvau.jpg',
      },
      {
        id: 7,
        title: "THE WEEKND",
        description: 'The biggest hits from the decade of excess.',
        imageUrl: '/assets/img/THEWK.jpg',
      },
      {
        id: 7,
        title: "CHARLIE PUTH",
        description: 'Charles Otto "Charlie" Puth Jr. is an American singe',
        imageUrl: '/assets/img/charlie.png',
      },{
        id: 7,
        title: "JUSTIN BIEBER",
        description: 'Bieber is famous for his ability to combine many different genres of music.',
        imageUrl: '/assets/img/justin.jpg',
      },{
        id: 7,
        title: "J-97",
        description: 'Is a Vietnamese male singer, songwriter, rapper and actor.',
        imageUrl: '/assets/img/jack.jpg',
      },{
        id: 7,
        title: "MR.SIRO",
        description: 'Vuong Quoc Tuan, commonly known by his stage name Mr. Siro, is a Vietnamese male musician and singer.',
        imageUrl: '/assets/img/siro.jpg',
      },{
        id: 7,
        title: "HỒ QUANG HIẾU",
        description: 'Nguyen Quang Hieu, commonly known by his stage name Ho Quang Hieu, is a Vietnamese male singer and actor.',
        imageUrl: '/assets/img/hieu.jpg',
      },{
        id: 7,
        title: "SNOOP DOGG",
        description: 'Calvin Cordozar Broadus, Jr. better known by his stage name Snoop Dogg',
        imageUrl: '/assets/img/snop.jpg',
      },{
        id: 7,
        title: "DATMANIAC",
        description: 'Rapper fastest flow from VietNam',
        imageUrl: '/assets/img/dat.jpg',
      },
  ];

const trendingSongs = [
    { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', imageUrl: 'https://picsum.photos/seed/song1/100' },
    { id: 2, title: 'As It Was', artist: 'Harry Styles', album: 'Harry\'s House', duration: '2:47', imageUrl: 'https://picsum.photos/seed/song2/100' },
    { id: 3, title: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:23', imageUrl: 'https://picsum.photos/seed/song3/100' },
    { id: 4, title: 'Good 4 U', artist: 'Olivia Rodrigo', album: 'SOUR', duration: '2:58', imageUrl: 'https://picsum.photos/seed/song4/100' },
    { id: 5, title: 'Stay', artist: 'The Kid LAROI, Justin Bieber', album: 'F*CK LOVE 3: OVER YOU', duration: '2:21', imageUrl: 'https://picsum.photos/seed/song5/100' },
];

const recentlyPlayed = [
    { id: 1, title: 'Home Sweet Home', description: 'G-DRAGON', imageUrl: '/assets/img/home.jpg' },
    { id: 2, title: 'HELLO', description: 'ADELE', imageUrl: '/assets/img/adele21.jpg' },
    { id: 3, title: 'Chắc ai đó sẽ về', description: 'MTP', imageUrl:'/assets/img/dlttad.jpg' },
    { id: 4, title: 'Blinding Lights', description: 'THE WEEKND', imageUrl:  '/assets/img/THEWK.jpg'},
    { id: 5, title: '1 Triệu năm', description: 'ĐEN', imageUrl: '/assets/img/1trnam.jpg' },
    { id: 6, title: 'Côn đồ trên con đò', description: 'DAMANIAC', imageUrl: '/assets/img/dat.jpg' },
    { id: 7 , title: 'Tự lau nước mắt', description: 'MR.SIRO', imageUrl: '/assets/img/siro.jpg' },
];

const artists = [
    { id: 1, name: 'The Weeknd', imageUrl: 'https://picsum.photos/seed/artist1/300' },
    { id: 2, name: 'Harry Styles', imageUrl: 'https://picsum.photos/seed/artist2/300' },
    { id: 3, name: 'Dua Lipa', imageUrl: 'https://picsum.photos/seed/artist3/300' },
    { id: 4, name: 'Olivia Rodrigo', imageUrl: 'https://picsum.photos/seed/artist4/300' },
    { id: 5, name: 'The Kid LAROI', imageUrl: 'https://picsum.photos/seed/artist5/300' },
    { id: 6, name: 'Justin Bieber', imageUrl: 'https://picsum.photos/seed/artist6/300' },
    { id: 7, name: 'Daft Punk', imageUrl: 'https://picsum.photos/seed/artist7/300' },
    { id: 8, name: 'Tame Impala', imageUrl: 'https://picsum.photos/seed/artist8/300' },
];

const browseCategories = [
    { name: 'Music', color: 'rgb(141, 103, 171)' }, { name: 'Podcasts', color: 'rgb(30, 50, 100)' },
    { name: 'Live Events', color: 'rgb(232, 17, 91)' }, { name: 'Made For You', color: 'rgb(115, 88, 255)' },
    { name: 'New Releases', color: 'rgb(220, 20, 140)' }, { name: 'Pop', color: 'rgb(240, 55, 165)' },
    { name: 'Hip-Hop', color: 'rgb(188, 89, 0)' }, { name: 'Rock', color: 'rgb(230, 30, 50)' },
    { name: 'Charts', color: 'rgb(132, 220, 210)' }, { name: 'Indie', color: 'rgb(215, 242, 125)' },
    { name: 'Discover', color: 'rgb(80, 155, 245)' }, { name: 'Mood', color: 'rgb(20, 138, 8)' },
];

// --- SVG ICONS ---
const HomeIcon = () => (<svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24"><path d="M13.5 1.515a3 3 0 0 0-3 0L3 5.845a2 2 0 0 0-1 1.732V21a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6h4v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V7.577a2 2 0 0 0-1-1.732l-7.5-4.33z" fill="currentColor"></path></svg>);
const SearchIcon = () => (<svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24" ><path d="M10.533 1.279a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21zm-8.533 10.5a8.5 8.5 0 1 1 17 0 8.5 8.5 0 0 1-17 0zm14.446 5.213a1 1 0 0 1-1.414 1.414l-2.796-2.795a1 1 0 0 1 1.414-1.414l2.796 2.795z" fill="currentColor"></path></svg>);
const LibraryIcon = () => (<svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1.5.866l8-4.5a1 1 0 0 0 0-1.732l-8-4.5zM15 4.311l6.832 3.843-6.832 3.843V4.311z" fill="currentColor"></path></svg>);
const PlayIcon = () => (<svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24"><path d="M7.05 3.606l13.49 7.788a.7.7 0 010 1.212L7.05 20.394A.7.7 0 016 19.788V4.212a.7.7 0 011.05-.606z" fill="black"></path></svg>);
const MusicIcon = () => (<svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v10.55A4.001 4.001 0 1014 17V7h4V3h-6zm-2 12a2 2 0 110-4 2 2 0 010 4z" fill="currentColor"></path></svg>);

// --- COMPONENTS ---

const Card: FC<{ item: { id: number, title: string, description: string, imageUrl: string } }> = ({ item }) => (
    <article className="card" aria-label={`Playlist: ${item.title}`}>
        <img src={item.imageUrl} alt={item.title} className="card-image" loading="lazy" />
        <h3 className="card-title">{item.title}</h3>
        <p className="card-description">{item.description}</p>
        <div className="play-button" aria-label={`Play ${item.title}`}>
            <PlayIcon />
        </div>
    </article>
);

const ArtistCard: FC<{ item: { id: number, name: string, imageUrl: string } }> = ({ item }) => (
     <article className="card" aria-label={`Artist: ${item.name}`}>
        <img src={item.imageUrl} alt={item.name} className="card-image artist-image" loading="lazy" />
        <h3 className="card-title">{item.name}</h3>
        <p className="card-description">Artist</p>
        <div className="play-button" aria-label={`Play music by ${item.name}`}>
            <PlayIcon />
        </div>
    </article>
);

const SongItem: FC<{ song: { id: number, title: string, artist: string, album: string, duration: string, imageUrl: string }, index: number }> = ({ song, index }) => (
    <div className="song-item" role="row" aria-rowindex={index + 1}>
        <div className="song-index" role="gridcell">{index + 1}</div>
        <div role="gridcell">
            <img src={song.imageUrl} alt={song.title} className="song-image" loading="lazy" />
        </div>
        <div className="song-details" role="gridcell">
            <span className="song-title">{song.title}</span>
            <span className="song-artist">{song.artist}</span>
        </div>
        <div className="song-album" role="gridcell">{song.album}</div>
        <div className="song-duration" role="gridcell">{song.duration}</div>
    </div>
);

const CategoryCard: FC<{ category: { name: string, color: string } }> = ({ category }) => (
    <div className="category-card" style={{ backgroundColor: category.color }}>
        <h3>{category.name}</h3>
    </div>
);

const ContentSection: FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <section className="content-section" aria-labelledby={`section-title-${title.replace(/\s+/g, '-').toLowerCase()}`}>
        <div className="section-header">
            <h2 id={`section-title-${title.replace(/\s+/g, '-').toLowerCase()}`} className="section-title">{title}</h2>
        </div>
        {children}
    </section>
);

const Sidebar: FC<{ activeView: string; setActiveView: (view: string) => void; }> = ({ activeView, setActiveView }) => (
    <aside className="sidebar">
        <div className="sidebar-logo" aria-label="MusicApp Logo">
  <FaMusic /> Music App
</div>

<nav aria-label="Main navigation">
  <ul>
    <li className={activeView === 'home' ? 'active' : ''} tabIndex={0} onClick={() => setActiveView('home')}>
      <AiFillHome /> Home
    </li>
    <li className={activeView === 'search' ? 'active' : ''} tabIndex={0} onClick={() => setActiveView('search')}>
      <BiSearch /> Search
    </li>
    <li
        className={activeView === 'library' ? 'active' : ''} tabIndex={0} onClick={() => setActiveView('library')}>
        <MdLibraryMusic /> Your Library
    </li>    
    <li
        className={activeView === 'ranking' ? 'active' : ''} tabIndex={0}onClick={() => setActiveView('ranking')}>
        <MdBarChart /> Ranking
    </li>  
  </ul>
</nav>
    </aside>
);

const Header: FC<{ activeView: string; searchQuery: string; setSearchQuery: (query: string) => void; }> = ({ activeView, searchQuery, setSearchQuery }) => (
    <header className="header">
        {activeView === 'search' ? (
            <div className="search-container">
                <SearchIcon />
                <input
                    type="search"
                    className="search-input"
                    placeholder="What do you want to listen to? Search for artists, songs, or playlists."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search for songs, artists, or playlists"
                />
            </div>
        ) : <div />}
        <div className="user-profile" tabIndex={0} aria-label="User profile menu">
            <img src="https://picsum.photos/seed/avatar/40" alt="User Avatar" />
            <span>Empty User</span>
        </div>
    </header>
);

const HomePage = () => {
    return (
        <div className="page-content">
            <h1 className="section-title" style={{ marginTop: '24px' }}>Good Evening</h1>
            <ContentSection title="Featured Playlists">
                <div className="card-grid">
                    {featuredPlaylists.map(playlist => <Card key={playlist.id} item={playlist} />)}
                </div>
            </ContentSection>
            <ContentSection title="Trending Songs">
                <div className="song-list" role="grid" aria-label="Trending songs">
                    {trendingSongs.map((song, index) => <SongItem key={song.id} song={song} index={index} />)}
                </div>
            </ContentSection>
             <ContentSection title="Recently Played">
                <div className="card-grid">
                    {recentlyPlayed.map(item => <Card key={item.id} item={item} />)}
                </div>
            </ContentSection>
        </div>
    );
};

const SearchPage: FC<{ searchQuery: string }> = ({ searchQuery }) => {
    const [foundSongs, setFoundSongs] = useState(trendingSongs);
    const [foundPlaylists, setFoundPlaylists] = useState(featuredPlaylists);
    const [foundArtists, setFoundArtists] = useState(artists);

    useEffect(() => {
        if (!searchQuery) {
            setFoundSongs([]);
            setFoundPlaylists([]);
            setFoundArtists([]);
            return;
        };
        
        const q = searchQuery.toLowerCase();
        setFoundSongs(trendingSongs.filter(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q) || s.album.toLowerCase().includes(q)));
        setFoundPlaylists(featuredPlaylists.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)));
        setFoundArtists(artists.filter(a => a.name.toLowerCase().includes(q)));
    }, [searchQuery]);

    if (!searchQuery) {
        return (
            <div className="page-content">
                <ContentSection title="Browse all">
                    <div className="category-card-grid">
                        {browseCategories.map(cat => <CategoryCard key={cat.name} category={cat} />)}
                    </div>
                </ContentSection>
            </div>
        );
    }
    
    const hasResults = foundSongs.length > 0 || foundPlaylists.length > 0 || foundArtists.length > 0;

    return (
        <div className="page-content">
            {!hasResults ? (
                <div className="no-results">
                    <h2>No results found for "{searchQuery}"</h2>
                    <p>Please make sure your words are spelled correctly, or use fewer or different keywords.</p>
                </div>
            ) : (
                <>
                    {foundSongs.length > 0 && (
                        <ContentSection title="Songs">
                            <div className="song-list" role="grid" aria-label="Song search results">
                                {foundSongs.map((song, index) => <SongItem key={song.id} song={song} index={index} />)}
                            </div>
                        </ContentSection>
                    )}
                    {foundArtists.length > 0 && (
                        <ContentSection title="Artists">
                            <div className="card-grid">
                                {foundArtists.map(artist => <ArtistCard key={artist.id} item={artist} />)}
                            </div>
                        </ContentSection>
                    )}
                    {foundPlaylists.length > 0 && (
                        <ContentSection title="Playlists">
                            <div className="card-grid">
                                {foundPlaylists.map(playlist => <Card key={playlist.id} item={playlist} />)}
                            </div>
                        </ContentSection>
                    )}
                </>
            )}
        </div>
    );
};


const App = () => {
    const [activeView, setActiveView] = useState('home');
    const [searchQuery, setSearchQuery] = useState('');

    // Clear search query when leaving search page
    useEffect(() => {
        if (activeView !== 'search') {
            setSearchQuery('');
        }
    }, [activeView]);

    return (
        <div className="app-container">
            <Sidebar activeView={activeView} setActiveView={setActiveView} />
            <main className="main-content">
                <Header activeView={activeView} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                {activeView === 'home' && <HomePage />}
                {activeView === 'search' && <SearchPage searchQuery={searchQuery} />}
            </main>
        </div>
    );
};

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}