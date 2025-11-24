import React from "react";

import "./Playlist.css";

import TrackList from "../TrackList/TrackList";

class PlayList extends React.Component{
    constructor(props) {
        super(props);      
        this.handleNameChange= this.handleNameChange.bind(this);
      }
    

      handleNameChange(event){
          this.props.onNameChange(event.target.value);
      } 
      
    render() {
        return(
         <div className="PlayList">
            <input 
            onChange={this.handleNameChange} 
            defaultValue={this.props.playlistName || "New Playlist"}/> 
            <TrackList 
                    tracks={this.props.playListTracks}
                    isRemoval={true}
                    onRemove={this.props.onRemove}/>
            <button className="Playlist-save" onClick={this.props.onSave}>
                SAVE TO SPOTIFY
                </button>
         </div>
        );
    }
}

export default PlayList;