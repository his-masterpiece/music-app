import React from 'react';
import '../App/App.css';

import Playlist from "../Playlist/Playlist";
import SearchBar from "../SearchBar/SearchBar";
import SearchResults from "../SearchResults/SearchResults";
import Spotify from "../util/Spotify";

class App extends React.Component{
  constructor(props){
    super(props);

    this.state={
      SearchResults: [],
      playlistName: "New Playlist",
      playlistTracks: [] 
    };

    this.search=this.search.bind(this);
    this.addTrack=this.addTrack.bind(this);
    this.removeTrack=this.removeTrack.bind(this);
    this.updatePlaylistName=this.updatePlaylistName.bind(this);
    this.savePlaylist=this.savePlaylist.bind(this);
    this.removeTrackSearch=this.removeTrackSearch.bind(this);
    this.doThese=this.doThese.bind(this);
  }

  search(term){
    Spotify.search(term).then(SearchResults =>{
      this.setState({SearchResults: SearchResults});
    });
  }

  addTrack(track){
    let tracks=this.state.playlistTracks;
    if(tracks.find(savedTrack=> savedTrack.id=== track.id)){
      return;
    }
    tracks.push(track);
    this.setState({playlistTracks: tracks });
  }
  
  removeTrack(track){
    let tracks = this.state.playlistTracks;
    let trackSearch=this.state.SearchResults;
    tracks=tracks.filter(currentTrack => currentTrack.id !==track.id);
    trackSearch.unshift(track);
    this.setState({playlistTracks: tracks});
  }

  removeTrackSearch(track){
    let tracks= this.state.SearchResults;
    tracks=tracks.filter(currentTrack => currentTrack.id!==track.id);
    this.setState({SearchResults:tracks});
  }

  doThese(track){
    this.addTrack(track);
    this.removeTrackSearch(track);
  }

  updatePlaylistName(name){
    this.setState({updatePlaylistName: name});
  }

  savePlaylist() {
    const trackUris = this.state.playlistTracks.map(track => track.uri);

    // Log playlist name and URIs for debugging
    console.log("Playlist Name:", this.state.playlistName);
    console.log("Track URIs:", trackUris);

    // Check if the playlist name or URIs are missing
    if (!this.state.playlistName || trackUris.length === 0) {
        console.error("Playlist name or track URIs missing.");
        alert("Please add a playlist name and at least one track before saving.");
        return;
    }

    // Call Spotify API to save the playlist
    Spotify.savePlaylist(this.state.playlistName, trackUris)
        .then(() => {
            console.log("Playlist saved successfully!");
            alert("Your playlist has been saved to Spotify!");
            // Reset the playlist name and tracks
            this.setState({
                playlistName: "New Playlist",
                playlistTracks: []
            });
        })
        .catch((error) => {
            console.error("Error saving playlist to Spotify:", error);
            alert("There was an error saving your playlist. Please try again.");
        });
}



render() {
  return (
    <div>
      <h1>
        <a href="http://localhost:3000">Musicophile</a>
      </h1>
      <div className="App">
        <SearchBar onSearch={this.search} />
        <div className="App.playlist">
          <SearchResults 
          SearchResults ={this.state.SearchResults} 
          onAdd={this.doThese}/>
          <Playlist 
          playlistName={this.state.playlistName}
          playlistTracks= {this.state.playlistTracks} 
          onNameChange={this.updatePlaylistName} 
          onRemove={this.removeTrack} 
          onSave={this.savePlaylist} /> 
          
        </div>
      </div>
    </div>
  );
 }
}

export default App;
