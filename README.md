# RoseHe_Enhypen_Fansite_WithJs

## Description
This is a fan website dedicated to **ENHYPEN**, a South Korean boy group formed through the survey show *I-LAND*.

---

### Features
- Play and pause **NO DOUBT** audio
- Change background color randomly
- Click button to display a random member photo
- Flexbox layout for colums with responsive design

---

## Screenshot Example
<img width="1352" height="720" alt="enhypen_fanpage" src="https://github.com/user-attachments/assets/23beb584-dc24-4a5b-b88e-86b12d42f914" />

---

## Example Code
### Play Music Button
```javascript id="music-example"
const playBtn = document.getElementById('playBtn');
const song = document.getElementById('song');

playBtn.addEventListener('click', () => {
    if(song.paused){
        song.play();
        playBtn.textContent = "Pause";
    } else {
        song.pause();
        playBtn.textContent = "Play";
    }
});
