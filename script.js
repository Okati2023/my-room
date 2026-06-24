const audio=document.getElementById('audio');
const tracks=[
{title:'Timeless',artist:'The Weeknd',file:'music/01-timeless.mp3'},
{title:'Song 2',artist:'Artist',file:'music/02-song.mp3'}
];
const playlist=document.getElementById('playlist');
tracks.forEach((t,i)=>{
 const d=document.createElement('div');
 d.className='track';
 d.innerHTML=`<span>${t.title} - ${t.artist}</span>
 <span><button onclick="playTrack(${i})">Play</button>
 <a href="${t.file}" download>Download</a></span>`;
 playlist.appendChild(d);
});
function playTrack(i){audio.src=tracks[i].file;audio.play();}
function playStart(){playTrack(0);}
function play138(){audio.src=tracks[0].file;audio.addEventListener('loadedmetadata',()=>{audio.currentTime=98;audio.play();},{once:true});}
