 const audios = document.querySelectorAll("audio");

  audios.forEach(audio => {
    audio.addEventListener("play", () => {
      audios.forEach(otherAudio => {
        if (otherAudio !== audio) {
          otherAudio.pause();
          otherAudio.currentTime = 0; // يرجّع الصوت لأول المقطع
        }
      });
    });
});

let audio = document.querySelectorAll("audio");

  for (var i = 0; i < audio.length; i++) {
    (function(index) {
      audio[index].addEventListener("ended", function() {
        if (index + 1 < audio.length) {
          audio[index + 1].play();
        }
      });
    })(i);
    }

  function searchSurah() {
    let searchValue = document.getElementById("search").value.toLowerCase();
    let countenr = document.querySelectorAll(".countenr");

    countenr.forEach(function (countenr) {
      let surahName = countenr.querySelector("h2").textContent.toLowerCase();
      if (surahName.indexOf(searchValue) !== -1) {
        countenr.style.display = "block";
        countenr.style.width ="300px";
      } else {
        countenr.style.display = "none";
      }
    });
  }
