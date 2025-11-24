const clientId = "339111d068324baf985d0fdbb131af04";
const redirectUri = "http://localhost:3000/"; // Make sure this matches your registered redirect URI
const scopes = ["user-read-private", "user-read-email"]; // Example Spotify scopes

let accessToken;

const Spotify = {
  getAccessToken() {
    if (accessToken) {
      return accessToken;
    }

    // Check if access token and expiration time are present in the URL
    const accessTokenMatch = window.location.href.match(/access_token=([^&]*)/);
    const expiresInMatch = window.location.href.match(/expires_in=([^&]*)/);

    if (accessTokenMatch && expiresInMatch) {
      accessToken = accessTokenMatch[1];
      const expiresIn = Number(expiresInMatch[1]);

      // Automatically clear the access token after it expires
      window.setTimeout(() => (accessToken = ""), expiresIn * 1000);

      // Remove the access token from the URL to clean it up
      window.history.pushState("Access Token", null, "/");
      return accessToken;
    } else {
      // Construct the authorization URL correctly
      const accessUrl = `https://accounts.spotify.com/authorize?client_id=${clientId}&response_type=token&scope=${encodeURIComponent(
        scopes.join(" ")
      )}&redirect_uri=${encodeURIComponent(redirectUri)}`;

      // Redirect the user to Spotify's login page
      window.location.href = accessUrl;
      console.log(accessUrl);
    }
    
  },

  search(term) {
    const accessToken = Spotify.getAccessToken();

    return fetch(`https://api.spotify.com/v1/search?type=track&q=${encodeURIComponent(term)}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })
      .then((response) => response.json())
      .then((jsonResponse) => {
        if (!jsonResponse.tracks) {
          return [];
        }
        return jsonResponse.tracks.items.map((track) => ({
          id: track.id,
          name: track.name,
          artist: track.artists[0].name, // Fix artist reference (plural: `artists`)
          album: track.album.name,
          uri: track.uri,
        }));
      });
  },

  savePlaylist(name, trackUris) {
    if (!name || !trackUris.length) {
        console.error("Playlist name or track URIs missing.");
        return Promise.reject("Playlist name or track URIs missing.");
    }

    const accessToken = Spotify.getAccessToken();
    const headers = { Authorization: `Bearer ${accessToken}` };

    return fetch("https://api.spotify.com/v1/me", { headers: headers })
        .then(response => response.json())
        .then(jsonResponse => {
            const userId = jsonResponse.id;

            // Create a new playlist
            return fetch(`https://api.spotify.com/v1/users/${userId}/playlists`, {
                headers: headers,
                method: "POST",
                body: JSON.stringify({ name: name })
            })
                .then(response => response.json())
                .then(jsonResponse => {
                    const playlistId = jsonResponse.id;

                    // Add tracks to the playlist
                    return fetch(`https://api.spotify.com/v1/playlists/${playlistId}/tracks`, {
                        headers: headers,
                        method: "POST",
                        body: JSON.stringify({ uris: trackUris })
                    });
                });
        })
        .catch(error => console.error("Error saving playlist:", error));
},
};

export default Spotify;










































































/*const clientId ="339111d068324baf985d0fdbb131af04";
const redirectUri="http://localhost:3000";
let accessToken;

const Spotify={
    getAccessToken(){
        if(accessToken){
            return accessToken;
        }

        const accessTokenMatch= window.location.href.match(/access_token=([^&]*)/);
        const expiresInMatch=window.location.href.match(/expires_in=([^&]*)/);
        if(accessTokenMatch && expiresInMatch){
            accessToken=accessTokenMatch[1];
            const expiresIn=Number(expiresInMatch[1]);
            window.setTimeout(()=> (accessToken=""),expiresIn * 1000);
            window.history.pushState("Access Token",null,"/");
            return accessToken;
            }else{
                const accessUrl=`https://accounts.spotify.com/authorize?client_id=${clientId}&response_type-token&scope-playlist-modify-public&redirect_url=${redirectUri}`;
                window.location=accessUrl;
            }
    },
    search(term){
        const accessToken=Spotify.getAccessToken();
        return fetch(`https://api.spotify.com/v1/search?type=track&g=${term})`,{
            headers:{
                Authorization: `Bearer ${accessToken}`
            }
        }).then(response => {
          return response.json();
        })
        .then(jsonResponse => {
            return Response.json();
        })
          .then(jsonResponse =>{
           if(!jsonResponse.tracks){
                return[];
            }
            return jsonResponse.tracks.items.map(track=> ({
                id: track.id,
                name: track.name,
                artist: track.artist[0].name,
                album: track.album.name,
                uri: track.uri
            }));
          });

        },
        savePlaylist(name, trackUris){
            if(!name || !trackUris.length){
                return;
            }
            const accessToken = Spotify.getAccessToken();
            const headers={Authorization: `Bearer ${accessToken}`};
            let userId;

            return fetch("https://api.spotify.com/v1/me",{headers:headers})
                .then(response => response.json())
                .then(jsonResponse => {
                 userId=jsonResponse.id;
                 return fetch(`https://api.spotify.com/v1/users/${userId}/playlists`,{
                    headers: headers,
                    method: "POST",
                    body: JSON.stringify({name:name})
                 })
                 .then(response => response.json())
                 .then(jsonResponse => {
                    const playlistId=jsonResponse.id;
                    return fetch(
                        `https://api.spotify.com/v1/users/${userId}/playlist/${playlistId}/tracks`,
                        {
                            headers: headers,
                            method: "POST",
                            body: JSON.stringify({uris: trackUris})                            
                        }
                    );
                 });
                });
        }
        };
export default Spotify; */