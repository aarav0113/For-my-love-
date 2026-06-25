const stars = document.getElementById("stars");
const fadeScreen = document.getElementById("fade-screen");
const storyScreen = document.getElementById("story-screen");
const storyContent = document.getElementById("story-content");
const storyText = document.getElementById("story-text");
const bg = document.getElementById("background");
const shootingStars = document.getElementById("shooting-stars");
const couple = document.getElementById("couple-hitbox");
const glow = document.getElementById("couple-glow");
const letterScreen = document.getElementById("letter-screen");
const letterText = document.getElementById("letter-text");
const memoryBtn = document.getElementById("memory-btn");
const music = document.getElementById("bg-music");

music.volume = 0;
const memoryScreen = document.getElementById("memory-screen");
const memoryImage = document.getElementById("memory-image");
const memoryCaption = document.getElementById("memory-caption");
const memoryNext = document.getElementById("memory-next");
const letterCard = document.getElementById("letter-card");
const finalScreen = document.getElementById("final-screen");
const finalText = document.getElementById("final-text");
const replayBtn = document.getElementById("replay-btn");
const finalHearts = document.getElementById("final-hearts");

// --------------------
// Stars
// --------------------

for(let i = 0; i < 40; i++){

    const star = document.createElement("span");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 65 + "%";

    star.style.animationDelay = Math.random() * 5 + "s";

    star.style.setProperty(
        "--duration",
        2 + Math.random() * 4 + "s"
    );

    star.style.width =
    star.style.height =
        Math.random() * 1.5 + 0.5 + "px";

    stars.appendChild(star);

}

// --------------------
// Mouse Parallax
// --------------------

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

document.addEventListener("mousemove",(e)=>{

    mouseX = (e.clientX / window.innerWidth - 0.5) * 25;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 25;

});

function animate(){

    currentX += (mouseX - currentX) * 0.05;
    currentY += (mouseY - currentY) * 0.05;

    bg.style.transform =
        `translate(${currentX}px,${currentY}px) scale(1.08)`;

    requestAnimationFrame(animate);

}

animate();

// --------------------
// Shooting Stars
// --------------------

function createShootingStar(){

    const star = document.createElement("div");

    star.classList.add("shooting-star");

    const fromRight = Math.random() > 0.5;

    star.style.top = (3 + Math.random() * 15) + "%";

    if(fromRight){

        star.style.left = "110%";

    }else{

        star.style.left = "-20%";

    }

    const angle = fromRight
        ? -25 - Math.random() * 20
        : 155 + Math.random() * 20;

    const distanceX = 600 + Math.random() * 400;
    const distanceY = 180 + Math.random() * 180;

    shootingStars.appendChild(star);

    star.animate(

        [
            {
                transform:`translate(0,0) rotate(${angle}deg)`,
                opacity:0
            },

            {
                opacity:1,
                offset:.1
            },

            {
                transform: fromRight
                    ? `translate(-${distanceX}px,${distanceY}px) rotate(${angle}deg)`
                    : `translate(${distanceX}px,${distanceY}px) rotate(${angle}deg)`,

                opacity:0
            }

        ],

        {
            duration:1000,
            easing:"cubic-bezier(.17,.67,.34,1)"
        }

    ).onfinish = ()=>{

        star.remove();

        setTimeout(
            createShootingStar,
            4000 + Math.random() * 6000
        );

    };

}

setTimeout(createShootingStar,4000);

// --------------------
// Couple Proximity
// --------------------

document.addEventListener("mousemove",(e)=>{

    const rect = couple.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    const maxDistance = 220;

    const strength = Math.max(
        0,
        1 - distance / maxDistance
    );

    // Smooth glow
    glow.style.opacity = strength * 0.9;

    glow.style.transform =
        `translate(-50%,-50%) scale(${0.9 + strength * 0.25})`;

    // Pointer only when close
    if(strength > 0.55){

        couple.classList.add("active");
        document.body.style.cursor = "pointer";

    }else{

        couple.classList.remove("active");
        document.body.style.cursor = "default";

    }

});
// --------------------
// Fireflies
// --------------------

const fireflies = document.getElementById("fireflies");

let proximity = 0;

// Update proximity
document.addEventListener("mousemove",(e)=>{

    const rect = couple.getBoundingClientRect();

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    const distance = Math.sqrt(dx * dx + dy * dy);

    proximity = Math.max(0, 1 - distance / 260);

});

function spawnFirefly(){

    if(proximity < 0.2){

        setTimeout(spawnFirefly,250);
        return;

    }

    const firefly = document.createElement("div");
    firefly.className = "firefly";

    // ---------- WHOLE GRASS AREA ----------

    const meadowLeft = window.innerWidth * 0.18;
    const meadowWidth = window.innerWidth * 0.64;

    const meadowTop = window.innerHeight - 170;
    const meadowHeight = 140;

    firefly.style.left =
        meadowLeft + Math.random() * meadowWidth + "px";

    firefly.style.top =
        meadowTop + Math.random() * meadowHeight + "px";

    // ---------- Random Size ----------

    const size = 3 + Math.random() * 4;

    firefly.style.width = size + "px";
    firefly.style.height = size + "px";

    // ---------- Random Brightness ----------

    firefly.style.opacity =
        0.5 + Math.random() * 0.5;

    fireflies.appendChild(firefly);

    const driftX = (Math.random() - 0.5) * 120;
    const driftY = 80 + Math.random() * 120;
    const scale = 0.8 + Math.random() * 0.8;

    firefly.animate(

        [

            {
                transform:"translate(0,0) scale(.4)",
                opacity:0
            },

            {
                opacity:1,
                offset:.15
            },

            {
                transform:
                    `translate(${driftX}px,-${driftY}px) scale(${scale})`,

                opacity:0
            }

        ],

        {

            duration:1800 + Math.random()*1800,
            easing:"ease-out"

        }

    ).onfinish = ()=>firefly.remove();

    const delay =
        350 - proximity * 250 + Math.random() * 250;

    setTimeout(spawnFirefly, delay);

}

spawnFirefly();

// =====================
// STORY DATA
// =====================

const pages = [

`Every love story begins with a moment.

Ours began without either of us realizing
how special this journey would become.`,

`From strangers...

to endless conversations...

to becoming each other's favorite person.`,

`And this...

is only the beginning. ❤️`

];

let page = 0;
const loveLetter = `So this is to the person who means the world to me...

Happy Birthday meri jaan ❤️🧿

I know you're probably thinking...

"Bc yeh kya hai? How did he make a whole website?" 😂

Trust me... this took a lot of effort. I honestly don't even know how many days and hours I spent making it, but for you... anything. 🤭❤️

Chhodo woh sab.

Happy Birthday once again, Annu ❤️

Thank you for always being with me, taking care of me, loving me, and making my life happier.

I love you forever. ❤️🧿`;
const finalMessage = `Thank you for walking into my life and making every ordinary day feel extraordinary.

No matter where life takes us, I promise to keep choosing you, again and again.

This is only the beginning of thousands of memories we'll create together.

I love you endlessly.

Forever Yours,
Aaru ❤️`;

// =====================
// TYPEWRITER
// =====================

const nextBtn = document.getElementById("next-btn");

let typing = false;

function typeStory(text){

    typing = true;

    nextBtn.style.display = "none";

    storyText.textContent = "";

    let i = 0;

    function type(){

        if(i < text.length){

            storyText.textContent += text.charAt(i);

            i++;

            setTimeout(type,35);

        }else{

            typing = false;

            nextBtn.style.display = "inline-block";

        }

    }

    type();

}
function typeLetter(text){

    memoryBtn.style.display = "none";
    letterCard.scrollTop = 0;

    letterText.textContent = "";

    letterText.style.opacity = "1";

    let i = 0;

    function type(){

        if(i < text.length){

            letterText.textContent += text.charAt(i);

            i++;

            setTimeout(type,35);

        }else{

            memoryBtn.style.display = "inline-block";

        }

    }

    type();

}
function typeFinal(text){

    replayBtn.style.display = "none";

    finalText.textContent = "";

    let i = 0;

    function type(){

        if(i < text.length){

            finalText.textContent += text.charAt(i);

            i++;

            setTimeout(type,35);

        }else{

            replayBtn.style.display = "inline-block";

        }

    }

    type();

}
function fadeInMusic(){

    music.play().catch(()=>{});

    let volume = 0;

    const fade = setInterval(()=>{

        volume += 0.02;

        if(volume >= 0.5){

            volume = 0.5;
            clearInterval(fade);

        }

        music.volume = volume;

    },120);

}
// =====================
// OPEN STORY
// =====================

couple.addEventListener("click",()=>{

    if(!couple.classList.contains("active")) return;
    
    fadeInMusic();

    fadeScreen.classList.add("active");

    bg.style.transition = "transform 2s ease";

    bg.style.transform =
        `translate(${currentX}px,${currentY}px) scale(1.22)`;

    setTimeout(()=>{

    storyScreen.classList.add("active");

    fadeScreen.classList.remove("active");

    couple.style.pointerEvents = "none";

    page = 0;

    typeStory(pages[page]);

},1800);

});
// =====================
// CONTINUE BUTTON
// =====================

nextBtn.addEventListener("click",()=>{

    if(typing) return;

    page++;

    if(page >= pages.length){

        nextBtn.textContent = "One Last Thing... ❤️";

        nextBtn.onclick = finalScene;

        return;

    }

    storyContent.animate(

        [

            {
                transform:"translateY(0) scale(1)",
                opacity:1
            },

            {
                transform:"translateY(8px) scale(.97)",
                opacity:.75,
                offset:.5
            },

            {
                transform:"translateY(0) scale(1)",
                opacity:1
            }

        ],

        {

            duration:700,
            easing:"ease"

        }

    );

    storyText.style.opacity = "0";

    setTimeout(()=>{

        storyText.style.opacity = "1";

        typeStory(pages[page]);

    },250);

});
function spawnFinalHeart(){

    if(!finalScreen.classList.contains("active")) return;

    const heart = document.createElement("div");

    heart.className = "final-heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        12 + Math.random() * 18 + "px";

    heart.style.setProperty(
        "--drift",
        (Math.random() - 0.5) * 120 + "px"
    );

    heart.style.animationDuration =
        5 + Math.random() * 4 + "s";

    finalHearts.appendChild(heart);

    heart.addEventListener("animationend",()=>{

        heart.remove();

    });

}
// =====================
// FINAL SCENE
// =====================

function finalScene(){

    storyScreen.classList.remove("active");

    setTimeout(()=>{

        letterScreen.classList.add("active");

        typeLetter(loveLetter);

    },700);

}
const memories = [

{
    image:"assets/memories/1.jpg",
    caption:"The beginning of everything ❤️"
},

{
    image:"assets/memories/2.jpg",
    caption:"One of my favourite moments 🥹"
},

{
    image:"assets/memories/3.jpg",
    caption:"Every picture with you is special ❤️"
},

{
    image:"assets/memories/4.jpg",
    caption:"Forever my favourite person 🫶"
},

{
    image:"assets/memories/5.jpg",
    caption:"And many more memories to come... ❤️"
}

];

let memoryIndex = 0;
memoryBtn.addEventListener("click", () => {

    letterScreen.classList.remove("active");

    memoryScreen.classList.add("active");

    memoryIndex = 0;

    showMemory();

});

function showMemory(){

    memoryImage.classList.remove("show");

    setTimeout(() => {

        memoryImage.src = memories[memoryIndex].image;

        memoryCaption.textContent = memories[memoryIndex].caption;

        memoryImage.onload = () => {

            memoryImage.classList.add("show");

        };

    },300);

}

memoryNext.addEventListener("click", () => {

    memoryIndex++;

    if(memoryIndex >= memories.length){

        memoryImage.style.opacity = "0";
        memoryCaption.style.opacity = "0";
        memoryNext.style.opacity = "0";

        setTimeout(()=>{

            memoryScreen.classList.remove("active");

            setTimeout(()=>{

                finalScreen.classList.add("active");

                const heartInterval = setInterval(()=>{

                    if(!finalScreen.classList.contains("active")){

                        clearInterval(heartInterval);
                        return;

                    }

                    spawnFinalHeart();

                },350);

                setTimeout(()=>{

                    typeFinal(finalMessage);

                },900);

            },500);

        },1200);

        return;

    }

    showMemory();

});
// =====================
// REPLAY STORY
// =====================

replayBtn.addEventListener("click",()=>{

    // Disable button
    replayBtn.disabled = true;

    // Fade screen to black
    fadeScreen.classList.add("active");

    // Fade music out
    const fade = setInterval(()=>{

        if(music.volume > 0.02){

            music.volume -= 0.02;

        }else{

            clearInterval(fade);

            music.pause();

        }

    },80);

    // Wait for browser to paint the black screen
    requestAnimationFrame(()=>{

        requestAnimationFrame(()=>{

            setTimeout(()=>{

               window.location.href = window.location.href;

            },1800);

        });

    });

});