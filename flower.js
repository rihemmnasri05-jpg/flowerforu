onload = () => {
    const c = setTimeout(() => {
        document.body.classList.remove("not-loaded");
        clearTimeout(c);
    }, 1000);
};


window.onload = () => {

    setTimeout(() => {
        document.body.classList.remove("not-loaded");
    }, 1000);


    const flowers = document.querySelectorAll(".flower");
    const audio = document.getElementById("bg-music");


    // Create love message
    const message = document.createElement("div");
    message.id = "loveMessage";

    message.innerHTML = `

I just want you to know how much you mean to me 🌷✨
You are like a beautiful flower in my life, bringing colors, smiles, and happiness
to every moment we share 🌺

Just like a garden becomes more beautiful with every flower that blooms,
my days become brighter because you are in them 🌸💐

Every laugh, every conversation, and every little memory with you feels like a
precious flower I want to keep forever 🌷

You are someone truly special, someone who makes ordinary moments feel magical
and fills my heart with warmth and happiness 🌺✨

I’m so grateful to have you in my life
Never forget how amazing, loved, and appreciated you are 🌸💗

May your days always be filled with smiles, happiness, and endless beautiful
flowers 🌷🌸💐

You will always be a special flower in my heart 🌺🩷✨
`;
    message.style.cssText = `
        display:none;
        position:fixed;
        top:50%;
        left:50%;
        transform:translate(-50%,-50%);
        background:rgba(0,0,0,.8);
        color:white;
        padding:25px 40px;
        width:70%;
        max-width:700px;
        border-radius:25px;
        font-size:22px;
        text-align:center;
        z-index:9999;
        box-shadow:0 0 30px pink;
        line-height:1.5;
    `;


    document.body.appendChild(message);



    flowers.forEach(flower => {

        flower.style.cursor = "pointer";


        flower.addEventListener("click", () => {


            // Play music
            if (audio) {
                audio.currentTime = 0;
                audio.play();
            }


            // Show message
            message.style.display = "block";


            // Flower animation
            flower.style.transform = "scale(1.1)";

            setTimeout(() => {
                flower.style.transform = "scale(1)";
            }, 300);



            // Floating pink flowers
            for (let i = 0; i < 25; i++) {

                const heart = document.createElement("div");

                heart.innerHTML = "🌸";

                heart.style.position = "fixed";
                heart.style.left = Math.random() * 100 + "vw";
                heart.style.top = "100vh";
                heart.style.fontSize = (20 + Math.random() * 20) + "px";
                heart.style.pointerEvents = "none";
                heart.style.transition = "30s linear";

                document.body.appendChild(heart);


                requestAnimationFrame(() => {
                    heart.style.transform = "translateY(-120vh)";
                    heart.style.opacity = "0";
                });


                setTimeout(() => heart.remove(), 4000);
            }



            // Hide message after 7 seconds
            setTimeout(() => {
                message.style.display = "none";
            }, 7000);

        });

    });

};