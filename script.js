const ul = document.querySelector(".ul-box");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const RankChart = document.querySelector(".ranker");

async function userData(youtuberArr) {
 
  for (const name of youtuberArr) {
    const userResponse = await fetch(`https://api.github.com/users/${name}`);
    const user = await userResponse.json();

    const li = document.createElement("li");
    li.innerHTML = `<div class="card">
                <img
                  src=${user.avatar_url}
                  alt="profile"
                />
  
                <h2>${user.name}</h2>
                <p class="username">@${user.login}</p>
  
                <div class="info">
                  <span>📦 ${user.public_repos} Repos</span>
                  <span>👥 ${user.followers} Followers</span>
                </div>
  
                <p class="location">📍 ${user.location}</p>
  
                <a href="https://github.com/${user.login}" target="_blank">
                  Visit Profile
                </a>
              </div>`;
    ul.appendChild(li);
  }

  let slideNumber = 0;
  RankChart.textContent = slideNumber+1;
  let existSlide = Array.from(ul.querySelectorAll("li")).length;

  // next btn

  function getFirstSlide() {
    ul.style.transform = `translateX(-0px)`;
    slideNumber = 0;
  }

  function getNextSlide() {
    slideNumber++;
    let value = 320 * slideNumber;
    ul.style.transform = `translateX(-${value}px)`;
  }

  function nextBtnFunc() {
    slideNumber >= existSlide - 1 ? getFirstSlide() : getNextSlide();
    RankChart.textContent = slideNumber+1;
  }

  nextBtn.addEventListener("click", nextBtnFunc);

  // prev btn

  function getPrevSlide() {
    slideNumber--;
    let value = 320 * slideNumber;
    ul.style.transform = `translateX(-${value}px)`;
  }

  function getLastSlide() {
    slideNumber = 4;
    let value = 320 * slideNumber;
    ul.style.transform = `translateX(-${value}px)`;
  }

  function prevBtnFunc() {    
    slideNumber === 0 ? getLastSlide() : getPrevSlide();
    RankChart.textContent = slideNumber+1;
  }

  prevBtn.addEventListener("click", prevBtnFunc);
}

const youtuberArr = [
  "hiteshchoudhary",
  "piyushgarg-dev",
  "yntpdotme",
  "Aestheticsuraj234",
  "hiteshchoudhary4554",
];
userData(youtuberArr);



