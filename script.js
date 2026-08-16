const KEY = "ourLittleWorldFinal_v1";

const EMOJIS = [
  "🧸","🐰","🐱","🐻","🌷","🦋","🐣","🍓","🌸"
];

/* =========================================================
   DEFAULT PROFILES
========================================================= */

const defaultProfiles = [
  {
    id:"joylyn",
    name:"Joylyn",
    username:"joylyn",
    bio:"Your bio goes here ♡",
    tagline:"Your original tagline",
    avatar:"🧸",
    gallery:[],
    playlist:[],
    voice:null
  },
  {
    id:"ellamae",
    name:"Ellamae",
    username:"ellamae",
    bio:"Your bio goes here ♡",
    tagline:"Your original tagline",
    avatar:"🐰",
    gallery:[],
    playlist:[],
    voice:null
  },
  {
    id:"mayann",
    name:"May Ann",
    username:"mayann",
    bio:"Your bio goes here ♡",
    tagline:"Your original tagline",
    avatar:"🐱",
    gallery:[],
    playlist:[],
    voice:null
  },
  {
    id:"janmarielle",
    name:"Jan Marielle",
    username:"janmarielle",
    bio:"Your bio goes here ♡",
    tagline:"Your original tagline",
    avatar:"🐻",
    gallery:[],
    playlist:[],
    voice:null
  },
  {
    id:"juvy",
    name:"Juvy",
    username:"juvy",
    bio:"Your bio goes here ♡",
    tagline:"Your original tagline",
    avatar:"🌷",
    gallery:[],
    playlist:[],
    voice:null
  },
  {
    id:"patricia",
    name:"Patricia",
    username:"patricia",
    bio:"Your bio goes here ♡",
    tagline:"Your original tagline",
    avatar:"🦋",
    gallery:[],
    playlist:[],
    voice:null
  },
  {
    id:"charmaine",
    name:"Charmaine",
    username:"charmaine",
    bio:"Your bio goes here ♡",
    tagline:"Your original tagline",
    avatar:"🐣",
    gallery:[],
    playlist:[],
    voice:null
  },
  {
    id:"savannah",
    name:"Savannah",
    username:"savannah",
    bio:"Your bio goes here ♡",
    tagline:"Your original tagline",
    avatar:"🍓",
    gallery:[],
    playlist:[],
    voice:null
  },
  {
    id:"guiajayra",
    name:"Guia Jayra",
    username:"guiajayra",
    bio:"Your bio goes here ♡",
    tagline:"Your original tagline",
    avatar:"🌸",
    gallery:[],
    playlist:[],
    voice:null
  }
];


/* =========================================================
   STORAGE
========================================================= */

function load(){
  try{
    const x = JSON.parse(localStorage.getItem(KEY));

    if(x){
      x.profiles = defaultProfiles;

      if(!defaultProfiles.some(p => p.id === x.current)){
        x.current = "joylyn";
      }

      x.posts = x.posts || [];
      x.sharedMedia = x.sharedMedia || [];
      x.jokes = x.jokes || [];
      x.messages = x.messages || [];

      return x;
    }
  }catch(e){
    console.log("Could not load saved data.");
  }

  return {
    current:"joylyn",
    profiles:defaultProfiles,
    posts:[],
    sharedMedia:[],
    jokes:[],
    messages:[]
  };
}

let state = load();

function save(){
  localStorage.setItem(KEY, JSON.stringify(state));
}

function profile(id = state.current){
  return state.profiles.find(p => p.id === id) || state.profiles[0];
}

function esc(s = ""){
  return String(s).replace(
    /[&<>"']/g,
    m => ({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      '"':"&quot;",
      "'":"&#039;"
    }[m])
  );
}

function avatarHTML(p, cls = "avatar"){
  if(
    p.avatar &&
    typeof p.avatar === "string" &&
    p.avatar.startsWith("data:")
  ){
    return `<img class="${cls}" src="${p.avatar}" alt="">`;
  }

  return `<div class="${cls}">${esc(p.avatar || "🧸")}</div>`;
}

function toast(msg){
  const t = document.querySelector(".toast");

  if(!t) return;

  t.textContent = msg;
  t.classList.add("show");

  setTimeout(() => {
    t.classList.remove("show");
  }, 1800);
}

function navButton(id,label,icon){
  return `
    <button
      data-nav="${id}"
      class="${currentPage === id ? "active" : ""}">
      ${icon} ${label}
    </button>
  `;
}

let currentPage = "home";


/* =========================================================
   MAIN RENDER
========================================================= */

function render(){

  const me = profile();

  document.getElementById("app").innerHTML = `
    <div class="app">

      <header class="topbar">

        <div class="brand">
          Our Little World <span>♡</span>
        </div>

        <div class="user-pill">

          ${avatarHTML(me)}

          <span>${esc(me.name)}</span>

          <select id="switchUser" title="Prototype profile switcher">
            ${state.profiles.map(p => `
              <option
                value="${p.id}"
                ${p.id === state.current ? "selected" : ""}>
                ${esc(p.name)}
              </option>
            `).join("")}
          </select>

        </div>

      </header>


      <div class="layout">

        <aside class="sidebar">

          <nav class="nav">

            ${navButton("home","Home","🏠")}
            ${navButton("friends","Friends","👭")}
            ${navButton("profile","My Profile","👤")}
            ${navButton("posts","Moments","🎬")}
            ${navButton("shared","Our Photos","📸")}
            ${navButton("jokes","Inside Jokes","😂")}
            ${navButton("chat","Circle Chat","💬")}
            ${navButton("games","Mini Games","🎮")}

          </nav>

        </aside>


        <main class="main">
          ${pageHTML()}
        </main>

      </div>


      <div id="modal" class="modal-backdrop"></div>

      <div class="toast"></div>

    </div>
  `;

  bind();
}


/* =========================================================
   PAGE HTML
========================================================= */

function pageHTML(){

  const me = profile();

  if(currentPage === "home"){
    return `
      <h1 class="page-title">
        Welcome to our little world ♡
      </h1>

      <p class="sub">
        A private little space for your circle.
      </p>

      <div class="grid two">

        <div class="card">
          <h3>👭 Friends</h3>

          <p class="sub">
            Everyone already has a cute temporary avatar.
          </p>

          <button class="btn" data-nav="friends">
            See profiles
          </button>
        </div>


        <div class="card">

          <h3>✨ Make it yours</h3>

          <p class="sub">
            Tap My Profile and replace the temporary details with your own.
          </p>

          <button class="btn secondary" data-nav="profile">
            Edit my profile
          </button>

        </div>

      </div>


      <h2>Recent moments</h2>

      ${postsHTML(3)}
    `;
  }


  if(currentPage === "friends"){

    return `
      <h1 class="page-title">
        Our Circle 👭
      </h1>

      <p class="sub">
        Each person can personalize their own profile.
      </p>

      <div class="grid two">

        ${state.profiles.map(p => `

          <div class="card friend-card">

            ${avatarHTML(p)}

            <div class="grow">

              <b>${esc(p.name)}</b>

              <small>
                @${esc(p.username)}
              </small>

              <small>
                ${esc(p.tagline)}
              </small>

            </div>

            <button
              class="btn secondary"
              data-view-profile="${p.id}">
              View
            </button>

          </div>

        `).join("")}

      </div>
    `;
  }


  if(currentPage === "profile"){
    return profileHTML(me);
  }


  if(currentPage === "posts"){

    return `
      <h1 class="page-title">
        TikTok Moments 🎬
      </h1>

      <p class="sub">
        Post your little memories. Everyone in this browser can react and comment.
      </p>

      <div class="card">

        <button class="btn" id="newPost">
          ＋ Create Post
        </button>

      </div>

      ${postsHTML()}
    `;
  }


  if(currentPage === "shared"){
    return sharedHTML();
  }


  if(currentPage === "jokes"){
    return jokesHTML();
  }


  if(currentPage === "chat"){
    return chatHTML();
  }


  if(currentPage === "games"){
    return gamesHTML();
  }

  return "";
}


/* =========================================================
   PROFILE
========================================================= */

function profileHTML(p){

  return `
    <div class="card">

      <div class="profile-head">

        ${avatarHTML(p,"avatar big")}

        <div class="grow">

          <h1 class="page-title">
            ${esc(p.name)}
          </h1>

          <div>
            @${esc(p.username)}
          </div>

          <div class="tagline">
            ✨ ${esc(p.tagline)}
          </div>

          <div class="bio">
            ${esc(p.bio)}
          </div>

        </div>

        <button class="btn" id="editProfile">
          Edit Profile
        </button>

      </div>

    </div>


    <div class="grid two">


      <div class="card">

        <div class="row spread">

          <h3>
            📸 My Gallery
          </h3>

          <button
            class="btn secondary"
            id="addGallery">
            ＋ Add
          </button>

        </div>

        ${
          p.gallery.length
          ?
          `
            <div class="gallery">
              ${p.gallery.map(x => `
                <img src="${x}" alt="">
              `).join("")}
            </div>
          `
          :
          `
            <div class="empty">
              No photos yet. Add your own ♡
            </div>
          `
        }

      </div>


      <div class="card">

        <div class="row spread">

          <h3>
            🎵 My Playlist
          </h3>

          <button
            class="btn secondary"
            id="addSong">
            ＋ Add song
          </button>

        </div>

        ${
          p.playlist.length
          ?
          `
            <div class="grid">

              ${p.playlist.map((s,i) => `

                <div class="row spread">

                  <span>
                    🎵 ${esc(s)}
                  </span>

                  <button
                    class="btn danger"
                    data-delete-song="${i}">
                    ×
                  </button>

                </div>

              `).join("")}

            </div>
          `
          :
          `
            <div class="empty">
              Your playlist is empty for now ♡
            </div>
          `
        }

      </div>


      <div class="card">

        <div class="row spread">

          <h3>
            🔊 Voice Greeting
          </h3>

          <button
            class="btn secondary"
            id="recordVoice">
            ${p.voice ? "Record again" : "Record"}
          </button>

        </div>

        <p class="sub">
          Say something like
          “Hi, I am ${esc(p.name)}!”
        </p>

        ${
          p.voice
          ?
          `<audio controls src="${p.voice}" style="width:100%"></audio>`
          :
          `<div class="empty">No greeting yet.</div>`
        }

      </div>


      <div class="card">

        <h3>
          🎬 My Posts
        </h3>

        <p class="sub">
          ${state.posts.filter(x => x.authorId === p.id).length}
          posts
        </p>

        <button
          class="btn secondary"
          data-nav="posts">
          See moments
        </button>

      </div>

    </div>
  `;
}


/* =========================================================
   POSTS / MOMENTS
========================================================= */

function postsHTML(limit = 999){

  const arr = [...state.posts]
    .reverse()
    .slice(0,limit);

  if(!arr.length){

    return `
      <div class="card empty">
        No moments yet. Be the first to post something ♡
      </div>
    `;
  }


  return `
    <div class="grid">

      ${arr.map(post => {

        const a = profile(post.authorId);

        const liked =
          (post.likes || []).includes(state.current);

        return `

          <article class="card post">

            <div class="post-head">

              ${avatarHTML(a)}

              <div class="grow">

                <b>
                  ${esc(a.name)}
                </b>

                <small>
                  @${esc(a.username)}
                </small>

              </div>

              <small>
                ${new Date(post.createdAt).toLocaleString()}
              </small>

            </div>


            ${
              post.text
              ?
              `<div class="post-text">
                ${esc(post.text)}
              </div>`
              :
              ""
            }


            ${
              post.mediaType === "image" && post.media
              ?
              `<img src="${post.media}" alt="">`
              :
              ""
            }


            ${
              post.mediaType === "video" && post.media
              ?
              `<video controls src="${post.media}"></video>`
              :
              ""
            }


            <div class="actions">

              <button
                class="action ${liked ? "liked" : ""}"
                data-like="${post.id}">
                ❤️ ${post.likes?.length || 0}
              </button>

              <button class="action">
                💬 ${post.comments?.length || 0}
              </button>

            </div>


            <div class="comment-list">

              ${(post.comments || []).map(c => `

                <div class="comment">

                  <b>
                    ${esc(profile(c.authorId).name)}:
                  </b>

                  <span>
                    ${esc(c.text)}
                  </span>

                </div>

              `).join("")}

            </div>


            <div class="comments-box">

              <input
                id="comment-${post.id}"
                placeholder="Write a comment...">

              <button
                class="btn secondary"
                data-comment="${post.id}">
                Send
              </button>

            </div>

          </article>

        `;

      }).join("")}

    </div>
  `;
}


/* =========================================================
   SHARED PHOTOS
========================================================= */

function sharedHTML(){

  return `
    <h1 class="page-title">
      Our Pictures Together 📸
    </h1>

    <p class="sub">
      Shared memories for the whole circle.
    </p>


    <div class="card">

      <button class="btn" id="addShared">
        ＋ Upload a shared photo/video
      </button>

    </div>


    <div class="grid two">

      ${
        state.sharedMedia.length
        ?
        state.sharedMedia
        .slice()
        .reverse()
        .map(x => `

          <div class="card post">

            ${
              x.type === "image"
              ?
              `<img src="${x.data}" alt="">`
              :
              `<video controls src="${x.data}"></video>`
            }


            <p class="sub">
              Posted by
              ${esc(profile(x.authorId).name)}
            </p>


            <div class="actions">

              <button
                class="action ${x.likes?.includes(state.current) ? "liked" : ""}"
                data-shared-like="${x.id}">
                ❤️ ${x.likes?.length || 0}
              </button>

            </div>


            <div class="comment-list">

              ${(x.comments || []).map(c => `

                <div class="comment">

                  <b>
                    ${esc(profile(c.authorId).name)}:
                  </b>

                  <span>
                    ${esc(c.text)}
                  </span>

                </div>

              `).join("")}

            </div>


            <div class="comments-box">

              <input
                id="shared-comment-${x.id}"
                placeholder="Comment...">

              <button
                class="btn secondary"
                data-shared-comment="${x.id}">
                Send
              </button>

            </div>

          </div>

        `).join("")
        :
        `
          <div class="card empty">
            Your shared memories will appear here ♡
          </div>
        `
      }

    </div>
  `;
}


/* =========================================================
   INSIDE JOKES
========================================================= */

function jokesHTML(){

  return `
    <h1 class="page-title">
      Inside Jokes 😂
    </h1>

    <p class="sub">
      Drop a random line your circle will remember forever.
    </p>


    <div class="card">

      <div class="field">

        <label>
          Inside joke
        </label>

        <textarea
          id="jokeText"
          placeholder="“Remember when...”"></textarea>

      </div>

      <button class="btn" id="addJoke">
        Post joke
      </button>

    </div>


    <div class="grid">

      ${state.jokes
        .slice()
        .reverse()
        .map(j => `

          <div class="card">

            <div class="post-head">

              ${avatarHTML(profile(j.authorId))}

              <div class="grow">

                <b>
                  ${esc(profile(j.authorId).name)}
                </b>

                <small>
                  ${new Date(j.createdAt).toLocaleString()}
                </small>

              </div>

            </div>


            <div class="post-text">
              ${esc(j.text)}
            </div>


            <div class="actions">

              ${["❤️","😂","😭","💀"].map(r => `

                <button
                  class="action"
                  data-joke-react="${j.id}"
                  data-reaction="${r}">
                  ${r}
                  ${(j.reactions?.[r] || []).length}
                </button>

              `).join("")}

            </div>


            <div class="comment-list">

              ${(j.comments || []).map(c => `

                <div class="comment">

                  <b>
                    ${esc(profile(c.authorId).name)}:
                  </b>

                  <span>
                    ${esc(c.text)}
                  </span>

                </div>

              `).join("")}

            </div>


            <div class="comments-box">

              <input
                id="joke-comment-${j.id}"
                placeholder="Comment...">

              <button
                class="btn secondary"
                data-joke-comment="${j.id}">
                Send
              </button>

            </div>

          </div>

        `).join("")}

    </div>
  `;
}


/* =========================================================
   CHAT
========================================================= */

function chatHTML(){

  return `
    <h1 class="page-title">
      Circle Chat 💬
    </h1>

    <p class="sub">
      A simple offline chat demo saved on this device.
    </p>


    <div class="card">

      <div class="chat" id="chat">

        ${
          state.messages.length
          ?
          state.messages.map(m => `

            <div class="bubble ${m.authorId === state.current ? "mine" : ""}">

              <b>
                ${esc(profile(m.authorId).name)}
              </b>

              <div>
                ${esc(m.text)}
              </div>

              <small>
                ${new Date(m.createdAt).toLocaleTimeString(
                  [],
                  {
                    hour:"2-digit",
                    minute:"2-digit"
                  }
                )}
              </small>

            </div>

          `).join("")
          :
          `
            <div class="empty">
              No messages yet. Say hi! 👋
            </div>
          `
        }

      </div>


      <div class="chat-compose">

        <input
          id="chatText"
          placeholder="Type a message...">

        <button
          class="btn"
          id="sendChat">
          Send
        </button>

      </div>

    </div>
  `;
}


/* =========================================================
   🎮 MINI GAMES MENU
========================================================= */

function gamesHTML(){

  return `
    <h1 class="page-title">
      Mini Games 🎮
    </h1>

    <p class="sub">
      Choose a little game and have fun with your circle! ♡
    </p>


    <div class="grid two">


      <!-- EMOJI -->

      <div class="card game-card">

        <div class="game-icon">
          🍓
        </div>

        <h2>
          Emoji Guess
        </h2>

        <p class="sub">
          Can you guess the correct emoji?
        </p>

        <button
          class="btn"
          data-game="emoji">
          Play 🎮
        </button>

      </div>


      <!-- MEMORY -->

      <div class="card game-card">

        <div class="game-icon">
          🧠
        </div>

        <h2>
          Memory Match
        </h2>

        <p class="sub">
          Find the matching emoji pairs!
        </p>

        <button
          class="btn"
          data-game="memory">
          Play 🧠
        </button>

      </div>


      <!-- RPS -->

      <div class="card game-card">

        <div class="game-icon">
          ✊
        </div>

        <h2>
          Rock Paper Scissors
        </h2>

        <p class="sub">
          Beat the computer!
        </p>

        <button
          class="btn"
          data-game="rps">
          Play ✊
        </button>

      </div>


      <!-- NUMBER -->

      <div class="card game-card">

        <div class="game-icon">
          🔢
        </div>

        <h2>
          Guess the Number
        </h2>

        <p class="sub">
          Guess a number from 1 to 20.
        </p>

        <button
          class="btn"
          data-game="number">
          Play 🔢
        </button>

      </div>


      <!-- TRIVIA -->

      <div class="card game-card">

        <div class="game-icon">
          ❓
        </div>

        <h2>
          Friend Trivia
        </h2>

        <p class="sub">
          Answer some fun questions!
        </p>

        <button
          class="btn"
          data-game="trivia">
          Play ❓
        </button>

      </div>


      <!-- FRIENDSHIP -->

      <div class="card game-card">

        <div class="game-icon">
          💗
        </div>

        <h2>
          Friendship Meter
        </h2>

        <p class="sub">
          How strong is your friendship?
        </p>

        <button
          class="btn"
          data-game="friendship">
          Check 💗
        </button>

      </div>


      <!-- LUCKY -->

      <div class="card game-card">

        <div class="game-icon">
          🎯
        </div>

        <h2>
          Lucky Challenge
        </h2>

        <p class="sub">
          Get a random challenge!
        </p>

        <button
          class="btn"
          data-game="lucky">
          Spin 🎯
        </button>

      </div>


      <!-- WOULD YOU RATHER -->

      <div class="card game-card">

        <div class="game-icon">
          😂
        </div>

        <h2>
          Would You Rather
        </h2>

        <p class="sub">
          Pick your answer!
        </p>

        <button
          class="btn"
          data-game="wyr">
          Play 😂
        </button>

      </div>

    </div>


    <div id="gameArea"></div>
  `;
}


/* =========================================================
   BIND EVERYTHING
========================================================= */

function bind(){

  /* NAVIGATION */

  document
    .querySelectorAll("[data-nav]")
    .forEach(b => {

      b.onclick = () => {

        currentPage = b.dataset.nav;

        render();
      };

    });


  /* SWITCH PROFILE */

  const sw = document.getElementById("switchUser");

  if(sw){

    sw.onchange = () => {

      state.current = sw.value;

      save();

      render();

    };

  }


  /* VIEW PROFILE */

  document
    .querySelectorAll("[data-view-profile]")
    .forEach(b => {

      b.onclick = () => {
        viewProfile(b.dataset.viewProfile);
      };

    });


  /* EDIT PROFILE */

  const edit =
    document.getElementById("editProfile");

  if(edit){
    edit.onclick = () => editProfile();
  }


  /* GALLERY */

  const addGallery =
    document.getElementById("addGallery");

  if(addGallery){

    addGallery.onclick = () => {

      pickFile(
        "image/*",
        data => {

          profile().gallery.push(data);

          save();

          render();

          toast("Photo added ♡");

        },
        true
      );

    };

  }


  /* SONG */

  const addSong =
    document.getElementById("addSong");

  if(addSong){

    addSong.onclick = () => {

      const s =
        prompt("Song title / link:");

      if(s){

        profile().playlist.push(s);

        save();

        render();

      }

    };

  }


  /* DELETE SONG */

  document
    .querySelectorAll("[data-delete-song]")
    .forEach(b => {

      b.onclick = () => {

        profile().playlist.splice(
          +b.dataset.deleteSong,
          1
        );

        save();

        render();

      };

    });


  /* VOICE */

  const record =
    document.getElementById("recordVoice");

  if(record){
    record.onclick = recordVoice;
  }


  /* NEW POST */

  const newPost =
    document.getElementById("newPost");

  if(newPost){
    newPost.onclick = postModal;
  }


  /* SHARED */

  const addShared =
    document.getElementById("addShared");

  if(addShared){
    addShared.onclick = sharedModal;
  }


  /* JOKE */

  const addJoke =
    document.getElementById("addJoke");

  if(addJoke){

    addJoke.onclick = () => {

      const input =
        document.getElementById("jokeText");

      const t =
        input.value.trim();

      if(!t) return;

      state.jokes.push({
        id:uid(),
        authorId:state.current,
        text:t,
        createdAt:Date.now(),
        reactions:{},
        comments:[]
      });

      save();

      render();

    };

  }


  /* CHAT */

  const send =
    document.getElementById("sendChat");

  if(send){
    send.onclick = sendChat;
  }


  const chatInput =
    document.getElementById("chatText");

  if(chatInput){

    chatInput.onkeydown = e => {

      if(e.key === "Enter"){
        sendChat();
      }

    };

  }


  /* POST LIKE */

  document
    .querySelectorAll("[data-like]")
    .forEach(b => {

      b.onclick = () => {
        toggleLike(b.dataset.like);
      };

    });


  /* POST COMMENT */

  document
    .querySelectorAll("[data-comment]")
    .forEach(b => {

      b.onclick = () => {
        addComment(b.dataset.comment);
      };

    });


  /* SHARED LIKE */

  document
    .querySelectorAll("[data-shared-like]")
    .forEach(b => {

      b.onclick = () => {
        sharedLike(b.dataset.sharedLike);
      };

    });


  /* SHARED COMMENT */

  document
    .querySelectorAll("[data-shared-comment]")
    .forEach(b => {

      b.onclick = () => {
        sharedComment(b.dataset.sharedComment);
      };

    });


  /* JOKE REACTION */

  document
    .querySelectorAll("[data-joke-react]")
    .forEach(b => {

      b.onclick = () => {

        jokeReact(
          b.dataset.jokeReact,
          b.dataset.reaction
        );

      };

    });


  /* JOKE COMMENT */

  document
    .querySelectorAll("[data-joke-comment]")
    .forEach(b => {

      b.onclick = () => {
        jokeComment(b.dataset.jokeComment);
      };

    });


  /* =====================================================
     🎮 MINI GAME CONNECTION
     
     THIS IS THE IMPORTANT FIX.
  ===================================================== */

  if(currentPage === "games"){
    setupGame();
  }
}


/* =========================================================
   GENERAL HELPERS
========================================================= */

function uid(){

  return (
    Date.now().toString(36) +
    Math.random().toString(36).slice(2,7)
  );

}


function viewProfile(id){

  state.current = id;

  currentPage = "profile";

  save();

  render();

}


function openModal(html){

  const m =
    document.getElementById("modal");

  m.innerHTML = `
    <div class="modal">
      ${html}
    </div>
  `;

  m.classList.add("show");

}


function closeModal(){

  const m =
    document.getElementById("modal");

  if(!m) return;

  m.classList.remove("show");

  m.innerHTML = "";

}


function pickFile(accept,cb,multiple=false){

  const i =
    document.createElement("input");

  i.type = "file";

  i.accept = accept;

  i.multiple = multiple;

  i.onchange = async () => {

    if(!i.files.length) return;

    if(multiple){

      for(const f of i.files){

        cb(
          await fileToDataURL(f)
        );

      }

    }
    else{

      cb(
        await fileToDataURL(i.files[0])
      );

    }

  };

  i.click();

}


function fileToDataURL(f){

  return new Promise((res,rej) => {

    const r = new FileReader();

    r.onload = () => res(r.result);

    r.onerror = rej;

    r.readAsDataURL(f);

  });

}


/* =========================================================
   EDIT PROFILE
========================================================= */

function editProfile(){

  const p = profile();

  openModal(`

    <button class="close" id="closeModal">
      ×
    </button>

    <h2>
      Edit Profile ✨
    </h2>


    <div class="field">

      <label>
        Display name
      </label>

      <input
        id="epName"
        value="${esc(p.name)}">

    </div>


    <div class="field">

      <label>
        Username
      </label>

      <input
        id="epUsername"
        value="${esc(p.username)}">

    </div>


    <div class="field">

      <label>
        Bio
      </label>

      <textarea id="epBio">${esc(p.bio)}</textarea>

    </div>


    <div class="field">

      <label>
        Tagline
      </label>

      <input
        id="epTagline"
        value="${esc(p.tagline)}">

    </div>


    <div class="field">

      <label>
        Profile picture
      </label>

      <input
        id="epAvatar"
        type="file"
        accept="image/*">

    </div>


    <p class="sub">
      Temporary avatar:
      ${
        p.avatar &&
        !p.avatar.startsWith("data:")
        ?
        esc(p.avatar)
        :
        "your uploaded photo"
      }
    </p>


    <div class="row">

      <button
        class="btn"
        id="saveProfile">
        Save Profile
      </button>

      <button
        class="btn secondary"
        id="cancelModal">
        Cancel
      </button>

    </div>

  `);


  document.getElementById("closeModal")
    .onclick = closeModal;

  document.getElementById("cancelModal")
    .onclick = closeModal;


  document.getElementById("saveProfile")
    .onclick = async () => {

      p.name =
        document.getElementById("epName")
          .value.trim() || "Friend";


      p.username =
        document.getElementById("epUsername")
          .value.trim()
          .replace(/^@/,"") || p.id;


      p.bio =
        document.getElementById("epBio")
          .value;


      p.tagline =
        document.getElementById("epTagline")
          .value;


      const f =
        document.getElementById("epAvatar")
          .files[0];


      if(f){

        p.avatar =
          await fileToDataURL(f);

      }


      save();

      closeModal();

      render();

      toast("Profile saved ♡");

    };

}


/* =========================================================
   CREATE POST
========================================================= */

function postModal(){

  openModal(`

    <button class="close" id="closeModal">
      ×
    </button>

    <h2>
      Create a Moment 🎬
    </h2>


    <div class="field">

      <label>
        Caption
      </label>

      <textarea
        id="postText"
        placeholder="What happened?"></textarea>

    </div>


    <div class="field">

      <label>
        Photo or video
      </label>

      <input
        id="postFile"
        type="file"
        accept="image/*,video/*">

    </div>


    <div class="row">

      <button
        class="btn"
        id="savePost">
        Post
      </button>

      <button
        class="btn secondary"
        id="cancelModal">
        Cancel
      </button>

    </div>

  `);


  document.getElementById("closeModal")
    .onclick = closeModal;

  document.getElementById("cancelModal")
    .onclick = closeModal;


  document.getElementById("savePost")
    .onclick = async () => {

      const text =
        document.getElementById("postText")
          .value.trim();

      const f =
        document.getElementById("postFile")
          .files[0];


      let media = null;

      let mediaType = null;


      if(f){

        media =
          await fileToDataURL(f);

        mediaType =
          f.type.startsWith("video")
          ?
          "video"
          :
          "image";

      }


      if(!text && !media){

        toast(
          "Add a caption or file first"
        );

        return;
      }


      state.posts.push({

        id:uid(),

        authorId:state.current,

        text,

        media,

        mediaType,

        createdAt:Date.now(),

        likes:[],

        comments:[]

      });


      save();

      closeModal();

      render();

    };

}


/* =========================================================
   POSTS ACTIONS
========================================================= */

function toggleLike(id){

  const p =
    state.posts.find(x => x.id === id);

  if(!p) return;

  p.likes = p.likes || [];

  const i =
    p.likes.indexOf(state.current);

  if(i >= 0){
    p.likes.splice(i,1);
  }
  else{
    p.likes.push(state.current);
  }

  save();

  render();

}


function addComment(id){

  const p =
    state.posts.find(x => x.id === id);

  const i =
    document.getElementById(
      "comment-" + id
    );

  if(!p || !i) return;

  const t =
    i.value.trim();

  if(!t) return;

  p.comments =
    p.comments || [];

  p.comments.push({
    authorId:state.current,
    text:t
  });

  save();

  render();

}


/* =========================================================
   SHARED MEDIA
========================================================= */

function sharedModal(){

  openModal(`

    <button class="close" id="closeModal">
      ×
    </button>

    <h2>
      Shared Memory 📸
    </h2>

    <p class="sub">
      Upload a photo or video for everyone in the circle.
    </p>

    <input
      id="sharedFile"
      type="file"
      accept="image/*,video/*">


    <div
      class="row"
      style="margin-top:15px">

      <button
        class="btn"
        id="saveShared">
        Upload
      </button>

      <button
        class="btn secondary"
        id="cancelModal">
        Cancel
      </button>

    </div>

  `);


  document.getElementById("closeModal")
    .onclick = closeModal;

  document.getElementById("cancelModal")
    .onclick = closeModal;


  document.getElementById("saveShared")
    .onclick = async () => {

      const f =
        document.getElementById("sharedFile")
          .files[0];


      if(!f){

        toast(
          "Choose a photo or video"
        );

        return;
      }


      state.sharedMedia.push({

        id:uid(),

        authorId:state.current,

        data:
          await fileToDataURL(f),

        type:
          f.type.startsWith("video")
          ?
          "video"
          :
          "image",

        likes:[],

        comments:[]

      });


      save();

      closeModal();

      render();

    };

}


function sharedLike(id){

  const x =
    state.sharedMedia.find(
      x => x.id === id
    );

  if(!x) return;

  x.likes =
    x.likes || [];

  const i =
    x.likes.indexOf(state.current);

  if(i >= 0){
    x.likes.splice(i,1);
  }
  else{
    x.likes.push(state.current);
  }

  save();

  render();

}


function sharedComment(id){

  const x =
    state.sharedMedia.find(
      x => x.id === id
    );

  const i =
    document.getElementById(
      "shared-comment-" + id
    );

  if(!x || !i) return;

  const t =
    i.value.trim();

  if(!t) return;

  x.comments =
    x.comments || [];

  x.comments.push({

    authorId:state.current,

    text:t

  });

  save();

  render();

}


/* =========================================================
   JOKE ACTIONS
========================================================= */

function jokeReact(id,r){

  const j =
    state.jokes.find(
      x => x.id === id
    );

  if(!j) return;

  j.reactions =
    j.reactions || {};

  j.reactions[r] =
    j.reactions[r] || [];


  const i =
    j.reactions[r]
      .indexOf(state.current);


  if(i >= 0){

    j.reactions[r]
      .splice(i,1);

  }
  else{

    j.reactions[r]
      .push(state.current);

  }


  save();

  render();

}


function jokeComment(id){

  const j =
    state.jokes.find(
      x => x.id === id
    );

  const i =
    document.getElementById(
      "joke-comment-" + id
    );

  if(!j || !i) return;

  const t =
    i.value.trim();

  if(!t) return;

  j.comments =
    j.comments || [];

  j.comments.push({

    authorId:state.current,

    text:t

  });


  save();

  render();

}


/* =========================================================
   CHAT
========================================================= */

function sendChat(){

  const i =
    document.getElementById("chatText");

  if(!i) return;

  const t =
    i.value.trim();

  if(!t) return;


  state.messages.push({

    id:uid(),

    authorId:state.current,

    text:t,

    createdAt:Date.now()

  });


  save();

  render();


  setTimeout(() => {

    const c =
      document.getElementById("chat");

    if(c){
      c.scrollTop =
        c.scrollHeight;
    }

  },0);

}


/* =========================================================
   VOICE RECORDING
========================================================= */

async function recordVoice(){

  if(!navigator.mediaDevices?.getUserMedia){

    toast(
      "Voice recording is not supported here"
    );

    return;
  }


  try{

    const stream =
      await navigator.mediaDevices
        .getUserMedia({
          audio:true
        });


    const chunks = [];

    const rec =
      new MediaRecorder(stream);


    openModal(`

      <button
        class="close"
        id="stopVoice">
        ×
      </button>

      <h2>
        🔊 Record Voice Greeting
      </h2>

      <p class="sub">
        Say your greeting, then tap Stop.
      </p>

      <div class="empty">
        Recording… 🎙️
      </div>

    `);


    document.getElementById("stopVoice")
      .onclick = () => rec.stop();


    rec.ondataavailable = e => {

      chunks.push(e.data);

    };


    rec.onstop = async () => {

      stream
        .getTracks()
        .forEach(t => t.stop());


      const blob =
        new Blob(
          chunks,
          {
            type:rec.mimeType
          }
        );


      profile().voice =
        await fileToDataURL(blob);


      save();

      closeModal();

      render();

      toast(
        "Voice greeting saved ♡"
      );

    };


    rec.start();

  }
  catch(e){

    toast(
      "Microphone permission was not allowed"
    );

  }

}


/* =========================================================
   =========================================================
   🎮🎮🎮 MINI GAMES
   =========================================================
   ========================================================= */


/* =========================================================
   GAME SETUP
========================================================= */

function setupGame(){

  const area =
    document.getElementById("gameArea");

  if(!area) return;


  /*
    THIS CONNECTS EVERY BUTTON
    WITH data-game TO THE CORRECT GAME.
  */

  document
    .querySelectorAll("[data-game]")
    .forEach(btn => {

      btn.onclick = () => {

        startMiniGame(
          btn.dataset.game
        );

      };

    });

}


/* =========================================================
   BACK TO GAMES
========================================================= */

function backToGames(){

  currentPage = "games";

  render();

}


/* =========================================================
   START GAME
========================================================= */

function startMiniGame(type){

  const area =
    document.getElementById("gameArea");

  if(!area) return;


  if(type === "emoji"){
    emojiGame(area);
  }

  else if(type === "memory"){
    memoryGame(area);
  }

  else if(type === "rps"){
    rpsGame(area);
  }

  else if(type === "number"){
    numberGame(area);
  }

  else if(type === "trivia"){
    triviaGame(area);
  }

  else if(type === "friendship"){
    friendshipGame(area);
  }

  else if(type === "lucky"){
    luckyGame(area);
  }

  else if(type === "wyr"){
    wouldYouRatherGame(area);
  }

}


/* =========================================================
   🍓 EMOJI GUESS
========================================================= */

function emojiGame(area){

  const emojis = [
    "🍓",
    "🐱",
    "🌷",
    "🦋",
    "🍕",
    "🐰",
    "⭐",
    "🎧",
    "🍩",
    "🐻"
  ];


  const target =
    emojis[
      Math.floor(
        Math.random() *
        emojis.length
      )
    ];


  const choices = [

    target,

    ...emojis
      .filter(x => x !== target)
      .sort(() => Math.random() - .5)
      .slice(0,3)

  ]
  .sort(() => Math.random() - .5);


  area.innerHTML = `

    <div class="card active-game">

      <button
        class="btn secondary"
        id="backGames">
        ← Back to Games
      </button>

      <h2>
        🍓 Emoji Guess
      </h2>

      <p>
        Remember this emoji:
      </p>

      <div class="game-target">
        ${target}
      </div>

      <p>
        Which one was it?
      </p>


      <div class="row game-choices">

        ${choices.map(x => `

          <button
            class="choice"
            data-emoji-choice="${x}">
            ${x}
          </button>

        `).join("")}

      </div>


      <p
        id="emojiResult"
        class="sub">
      </p>

    </div>

  `;


  document.getElementById("backGames")
    .onclick = backToGames;


  document
    .querySelectorAll("[data-emoji-choice]")
    .forEach(btn => {

      btn.onclick = () => {

        const result =
          document.getElementById(
            "emojiResult"
          );


        if(
          btn.dataset.emojiChoice ===
          target
        ){

          result.textContent =
            "Correct! 🎉💗";


          setTimeout(() => {

            emojiGame(area);

          },700);

        }
        else{

          result.textContent =
            "Nope! 😂 Try again!";

        }

      };

    });

}


/* =========================================================
   🧠 MEMORY MATCH
========================================================= */

function memoryGame(area){

  const emojis = [
    "🐰","🐰",
    "🌷","🌷",
    "🦋","🦋",
    "🍓","🍓"
  ];


  emojis.sort(
    () => Math.random() - .5
  );


  let first = null;

  let locked = false;

  let matched = 0;


  area.innerHTML = `

    <div class="card active-game">

      <button
        class="btn secondary"
        id="backGames">
        ← Back to Games
      </button>

      <h2>
        🧠 Memory Match
      </h2>

      <p>
        Find all the matching pairs!
      </p>


      <div class="memory-grid">

        ${emojis.map((e,i) => `

          <button
            class="memory-card"
            data-memory="${e}"
            data-index="${i}">
            ?
          </button>

        `).join("")}

      </div>


      <p
        id="memoryResult"
        class="sub">
      </p>

    </div>

  `;


  document.getElementById("backGames")
    .onclick = backToGames;


  document
    .querySelectorAll(".memory-card")
    .forEach(card => {

      card.onclick = () => {

        if(
          locked ||
          card.classList.contains("matched") ||
          card === first
        ){
          return;
        }


        card.textContent =
          card.dataset.memory;


        if(!first){

          first = card;

          return;

        }


        if(
          first.dataset.memory ===
          card.dataset.memory
        ){

          first.classList.add(
            "matched"
          );

          card.classList.add(
            "matched"
          );


          matched++;

          first = null;


          if(matched === 4){

            document.getElementById(
              "memoryResult"
            ).textContent =
              "You matched them all! 🎉🧠";

          }

        }

        else{

          locked = true;


          setTimeout(() => {

            first.textContent = "?";

            card.textContent = "?";

            first = null;

            locked = false;

          },700);

        }

      };

    });

}


/* =========================================================
   ✊ ROCK PAPER SCISSORS
========================================================= */

function rpsGame(area){

  const choices = [
    "Rock",
    "Paper",
    "Scissors"
  ];


  area.innerHTML = `

    <div class="card active-game">

      <button
        class="btn secondary"
        id="backGames">
        ← Back to Games
      </button>

      <h2>
        ✊ Rock Paper Scissors
      </h2>

      <p>
        Choose your move!
      </p>


      <div class="row game-choices">

        <button
          class="btn"
          data-rps="Rock">
          🪨 Rock
        </button>

        <button
          class="btn"
          data-rps="Paper">
          📄 Paper
        </button>

        <button
          class="btn"
          data-rps="Scissors">
          ✂️ Scissors
        </button>

      </div>


      <p
        id="rpsResult"
        class="sub">
      </p>

    </div>

  `;


  document.getElementById("backGames")
    .onclick = backToGames;


  document
    .querySelectorAll("[data-rps]")
    .forEach(btn => {

      btn.onclick = () => {

        const player =
          btn.dataset.rps;


        const computer =
          choices[
            Math.floor(
              Math.random() *
              choices.length
            )
          ];


        let result = "";


        if(player === computer){

          result =
            `You: ${player} | Computer: ${computer} — Draw! 😂`;

        }

        else if(

          (player === "Rock" &&
            computer === "Scissors") ||

          (player === "Paper" &&
            computer === "Rock") ||

          (player === "Scissors" &&
            computer === "Paper")

        ){

          result =
            `You: ${player} | Computer: ${computer} — YOU WIN! 🎉💗`;

        }

        else{

          result =
            `You: ${player} | Computer: ${computer} — Computer wins! 😂`;

        }


        document.getElementById(
          "rpsResult"
        ).textContent = result;

      };

    });

}


/* =========================================================
   🔢 GUESS THE NUMBER
========================================================= */

function numberGame(area){

  const target =
    Math.floor(
      Math.random() * 20
    ) + 1;


  area.innerHTML = `

    <div class="card active-game">

      <button
        class="btn secondary"
        id="backGames">
        ← Back to Games
      </button>

      <h2>
        🔢 Guess the Number
      </h2>

      <p>
        I'm thinking of a number from
        <b>1 to 20</b>.
      </p>


      <div class="field">

        <input
          id="numberGuess"
          type="number"
          min="1"
          max="20"
          placeholder="Enter your guess">

      </div>


      <button
        class="btn"
        id="checkNumber">
        Guess!
      </button>


      <p
        id="numberResult"
        class="sub">
      </p>

    </div>

  `;


  document.getElementById("backGames")
    .onclick = backToGames;


  document.getElementById("checkNumber")
    .onclick = () => {

      const input =
        document.getElementById(
          "numberGuess"
        );


      const guess =
        Number(input.value);


      const result =
        document.getElementById(
          "numberResult"
        );


      if(!guess){

        result.textContent =
          "Enter a number first! 😭";

        return;

      }


      if(guess === target){

        result.textContent =
          "CORRECT! 🎉 You got it!";

      }

      else if(guess < target){

        result.textContent =
          "Too low! 👀 Try again.";

      }

      else{

        result.textContent =
          "Too high! 👀 Try again.";

      }

    };

}


/* =========================================================
   ❓ FRIEND TRIVIA
========================================================= */

function triviaGame(area){

  const questions = [

    {
      q:"Which page is for your circle's shared photos?",
      a:[
        "Our Photos",
        "Circle Chat",
        "Mini Games"
      ],
      correct:0
    },

    {
      q:"Which page contains funny memories and jokes?",
      a:[
        "Inside Jokes",
        "My Profile",
        "Home"
      ],
      correct:0
    },

    {
      q:"Where can you edit your name and bio?",
      a:[
        "My Profile",
        "Our Photos",
        "Games"
      ],
      correct:0
    },

    {
      q:"What is this website called?",
      a:[
        "Our Little World",
        "Big World",
        "Friend Zone"
      ],
      correct:0
    }

  ];


  let score = 0;

  let index = 0;


  function showQuestion(){

    const q =
      questions[index];


    area.innerHTML = `

      <div class="card active-game">

        <button
          class="btn secondary"
          id="backGames">
          ← Back to Games
        </button>

        <h2>
          ❓ Friend Trivia
        </h2>

        <p>
          <b>
            Question
            ${index + 1}
            of
            ${questions.length}
          </b>
        </p>

        <h3>
          ${q.q}
        </h3>


        <div class="grid">

          ${q.a.map((x,i) => `

            <button
              class="btn secondary"
              data-trivia="${i}">
              ${x}
            </button>

          `).join("")}

        </div>

      </div>

    `;


    document.getElementById("backGames")
      .onclick = backToGames;


    document
      .querySelectorAll("[data-trivia]")
      .forEach(btn => {

        btn.onclick = () => {

          if(
            +btn.dataset.trivia ===
            q.correct
          ){

            score++;

          }


          index++;


          if(index < questions.length){

            showQuestion();

          }

          else{

            area.innerHTML = `

              <div class="card active-game">

                <button
                  class="btn secondary"
                  id="backGames">
                  ← Back to Games
                </button>

                <h2>
                  ❓ Friend Trivia
                </h2>

                <h2>
                  You scored
                  ${score}/${questions.length}!
                  🎉
                </h2>

                <p class="sub">

                  ${
                    score === questions.length
                    ?
                    "Perfect! You know your little world! 💗"
                    :
                    "Nice try! 😂 Play again!"
                  }

                </p>


                <button
                  class="btn"
                  id="playTriviaAgain">
                  Play Again
                </button>

              </div>

            `;


            document.getElementById(
              "backGames"
            ).onclick = backToGames;


            document.getElementById(
              "playTriviaAgain"
            ).onclick = () => {

              triviaGame(area);

            };

          }

        };

      });

  }


  showQuestion();

}


/* =========================================================
   💗 FRIENDSHIP METER
========================================================= */

function friendshipGame(area){

  const score =
    Math.floor(
      Math.random() * 21
    ) + 80;


  area.innerHTML = `

    <div class="card active-game">

      <button
        class="btn secondary"
        id="backGames">
        ← Back to Games
      </button>

      <h2>
        💗 Friendship Meter
      </h2>

      <p>
        Checking your friendship level...
      </p>


      <div class="friendship-score">
        ${score}%
      </div>


      <h3>

        ${
          score >= 95
          ?
          "BESTIES FOREVER! 😭💗"

          :

          score >= 90
          ?
          "Super close! 🥹💕"

          :

          "Cute friendship! 🌷💗"
        }

      </h3>


      <button
        class="btn"
        id="friendshipAgain">
        Check Again
      </button>

    </div>

  `;


  document.getElementById("backGames")
    .onclick = backToGames;


  document.getElementById(
    "friendshipAgain"
  ).onclick = () => {

    friendshipGame(area);

  };

}


/* =========================================================
   🎯 LUCKY CHALLENGE
========================================================= */

function luckyGame(area){

  const challenges = [

    "Send a random cute message to your friend 💗",

    "Take a funny selfie 😂",

    "Tell your friends a random story 🤣",

    "Say something nice about everyone 🌷",

    "Do your funniest dance for 10 seconds 💃",

    "Send your favorite emoji to the group 🥹",

    "Tell an embarrassing but funny story 😂",

    "Give someone a virtual hug 🤗",

    "Change your profile tagline to something funny 😭"

  ];


  const challenge =
    challenges[
      Math.floor(
        Math.random() *
        challenges.length
      )
    ];


  area.innerHTML = `

    <div class="card active-game">

      <button
        class="btn secondary"
        id="backGames">
        ← Back to Games
      </button>

      <h2>
        🎯 Lucky Challenge
      </h2>


      <div class="challenge-box">

        <h2>
          ✨ Your Challenge ✨
        </h2>

        <p>
          ${challenge}
        </p>

      </div>


      <button
        class="btn"
        id="anotherChallenge">
        Another One 🎯
      </button>

    </div>

  `;


  document.getElementById("backGames")
    .onclick = backToGames;


  document.getElementById(
    "anotherChallenge"
  ).onclick = () => {

    luckyGame(area);

  };

}


/* =========================================================
   😂 WOULD YOU RATHER
========================================================= */

function wouldYouRatherGame(area){

  const questions = [

    [
      "Be able to fly? 🪽",
      "or",
      "Be invisible? 👻"
    ],

    [
      "Eat pizza forever? 🍕",
      "or",
      "Eat fries forever? 🍟"
    ],

    [
      "Travel with your bestie? ✈️",
      "or",
      "Travel alone? 🌍"
    ],

    [
      "Never use TikTok? 😭",
      "or",
      "Never use Instagram? 😂"
    ],

    [
      "Have unlimited money? 💰",
      "or",
      "Have unlimited vacation days? 🏖️"
    ],

    [
      "Laugh at everything? 😂",
      "or",
      "Sleep all day? 😴"
    ],

    [
      "Have a cute puppy? 🐶",
      "or",
      "Have a cute kitten? 🐱"
    ]

  ];


  const q =
    questions[
      Math.floor(
        Math.random() *
        questions.length
      )
    ];


  area.innerHTML = `

    <div class="card active-game">

      <button
        class="btn secondary"
        id="backGames">
        ← Back to Games
      </button>

      <h2>
        😂 Would You Rather
      </h2>

      <h3>
        Would you rather...
      </h3>


      <div class="row game-choices">

        <button
          class="btn"
          id="wyrA">
          ${q[0]}
        </button>


        <button
          class="btn secondary"
          id="wyrB">
          ${q[2]}
        </button>

      </div>


      <p
        id="wyrResult"
        class="sub">
      </p>


      <button
        class="btn"
        id="anotherWyr">
        Another Question 😂
      </button>

    </div>

  `;


  document.getElementById("backGames")
    .onclick = backToGames;


  document.getElementById("wyrA")
    .onclick = () => {

      document.getElementById(
        "wyrResult"
      ).textContent =
        "Interesting choice! 😂💗";

    };


  document.getElementById("wyrB")
    .onclick = () => {

      document.getElementById(
        "wyrResult"
      ).textContent =
        "HAHAHA good choice! 😭😂";

    };


  document.getElementById("anotherWyr")
    .onclick = () => {

      wouldYouRatherGame(area);

    };

}


/* =========================================================
   🚀 START WEBSITE
========================================================= */

render();