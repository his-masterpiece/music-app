import React from "react";
import PropTypes from "prop-types";

import "./TrackList.css";

import Track from "../Track/Track";

class TrackList extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
          tracks: [], // Default to an empty array
        };
      }

    render() {
        const {tracks} = this.props;

        console.log("TrackList props:", this.props.tracks);
        
        if (!tracks || !Array.isArray(tracks)) {
            return <div>No tracks available</div>; // Graceful fallback
          }
        

        return(
         <div className="TrackList">
            {this.props.tracks.map(track =>{
                return(
                    < Track 
                    track={track}
                    key={track.id}
                    onAdd={this.props.onAdd}
                    isRemoval={this.props.isRemoval}
                    onRemove={this.props.onRemove}
                    />
                );
            })}
         </div>
        );
    }
    static defaultProps = {
        tracks: [], // Default empty array
      };
}
//Define prop types
TrackList.propTypes = {
    tracks: PropTypes.arrayOf(PropTypes.object).isRequired, // Expected to be an array of objects
    onAdd: PropTypes.func.isRequired,                        // Expected to be a function
    isRemoval: PropTypes.bool.isRequired,                    // Expected to be a boolean
    onRemove: PropTypes.func.isRequired                      // Expected to be a function
};

TrackList.defaultProps = {
    tracks: [], // Default to an empty array
  };

export default TrackList;