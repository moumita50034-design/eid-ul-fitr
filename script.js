const audio = document.getElementById('bgMusic');
const statusText = document.getElementById('status');

function openAndPlay() {
    document.getElementById('envelope').classList.toggle('open');
    if (audio.paused) {
        audio.play().then(() => {
            statusText.innerText = "🎵 Now Playing: Eid Mubarak";
        }).catch(err => {
            console.log("Music error: ", err);
        });
    }
}

function showSalami(e) {
    e.stopPropagation();
    document.getElementById('salamiModal').style.display = 'flex';
}

function giveSalami(amount) {
    document.getElementById('salamiModal').style.display = 'none';
    const takaModal = document.getElementById('takaModal');
    const takaImg = document.getElementById('takaImg');
    const takaText = document.getElementById('takaText');

    // Niche ami reliable image link diyechi
    let imgUrl = "";
    if(amount === 1000) imgUrl = "https://i.ibb.co/XfRk9Y0/1000taka.jpg"; 
    if(amount === 500) imgUrl = "https://i.ibb.co/mS7S8Gq/500taka.jpg";
    if(amount === 200) imgUrl = "https://i.ibb.co/0Ym6YmY/200taka.jpg";

    takaImg.src = imgUrl;
    takaText.innerText = "Congratulations! Apni " + amount + " taka Eid salami peyechhen! 🧧";
    
    // Taka Modal dekhano
    takaModal.style.display = 'flex';
}
