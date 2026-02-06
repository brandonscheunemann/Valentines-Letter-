const message = `Liebe, Mein Schatz. 
Thank you for always being there with me. Through the highs and lows, we stood firm. Thank you for being a lovely girlfriend who cares and is thoughtful of others. As you smile, my day brightens, and when you are down, we are around you, down with you. Without you knowing it, you affect others in ways you don’t see. Thank you for going through so much just to make others happy. You deserve the world and all the flowers you can think of. This valentine marks the 2nd time we celebrate it together. I Love You so much babe and I am so grateful to have you in my life. As we go through so much hardness we are still stuck together, and I appreciate everything that has happened in order for us to be here together. I Love My beautiful girl very bery much, and I just want her and no one else. Happy Valentine’s Day Mi Amor. Love You Loads `;

console.log("script.js loaded");

function showLetter() {
  const intro = document.getElementById("introText");
  const btn = document.querySelector(".btn");
  const letterBox = document.getElementById("letterBox");
  const typedText = document.getElementById("typedText");

  if (!intro || !btn || !letterBox || !typedText) {
    console.error("Missing element(s)");
    return;
  }

  // fully remove intro so it can't block anything
  intro.style.display = "none";
  btn.style.display = "none";

  letterBox.style.display = "block";
  typedText.innerHTML = "";

  let i = 0;

  function typeWriter() {
    if (i < message.length) {
      typedText.innerHTML += message.charAt(i);
      i++;
      setTimeout(typeWriter, 30);
    }
  }

  typeWriter();
}