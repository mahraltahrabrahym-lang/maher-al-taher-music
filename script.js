// أضف الأغاني التي تملك حق نشرها إلى مجلد songs، ثم أضف بياناتها هنا.
const songs = [
  { title: "أضف اسم الأغنية الأولى", artist: "اسم الفنان", file: "songs/song-1.mp3" },
  { title: "أضف اسم الأغنية الثانية", artist: "اسم الفنان", file: "songs/song-2.mp3" }
];

const list = document.getElementById("song-list");
const search = document.getElementById("search");
const player = document.getElementById("audio-player");
const nowPlaying = document.getElementById("now-playing");

function renderSongs(query = "") {
  list.innerHTML = "";
  const filtered = songs.filter(song =>
    (song.title + " " + song.artist).toLowerCase().includes(query.trim().toLowerCase())
  );

  if (!filtered.length) {
    list.innerHTML = '<p class="hint">لا توجد نتائج مطابقة.</p>';
    return;
  }

  filtered.forEach(song => {
    const item = document.createElement("article");
    item.className = "song";
    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = song.title;
    const artist = document.createElement("p");
    artist.textContent = song.artist;
    info.append(title, artist);

    const button = document.createElement("button");
    button.textContent = "استمع";
    button.addEventListener("click", () => {
      player.src = song.file;
      nowPlaying.textContent = "يتم تشغيل: " + song.title + " — " + song.artist;
      player.play().catch(() => {
        nowPlaying.textContent = "لم يتم العثور على الملف الصوتي. أضف الملف إلى مجلد songs بالاسم المحدد في script.js.";
      });
    });
    item.append(info, button);
    list.append(item);
  });
}
search.addEventListener("input", e => renderSongs(e.target.value));
document.getElementById("year").textContent = new Date().getFullYear();
renderSongs();
