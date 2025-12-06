const popup = document.getElementById('popup');
const popupImg = document.getElementById('popup-img');
const downloadBtn = document.getElementById('download-btn');
const closeBtn = document.querySelector('.popup .close');
const container = document.getElementById("container");
let i = 1;
let meta = {};

fetch("./data.json")
  .then((r) => r.json())
  .then((d) => {
    meta = d;
    loadNextImage();
  });

function loadNextImage() {
  const img = new Image();
  img.src = `./src/${i}.JPG`;

  img.onload = () => {
    const div = document.createElement("div");
    div.className = "img";
    div.style.backgroundImage = `url('${img.src}')`;

    if (img.naturalHeight > img.naturalWidth) {
      div.classList.add("portrait");
    }

    if (meta[i]) {
      const title = document.createElement("h2");
      const desc = document.createElement("p");

      title.innerText = meta[i].title;
      desc.innerText = meta[i].desc;

      div.appendChild(title);
      div.appendChild(desc);
    }

    container.appendChild(div);
    i++;
    loadNextImage();
  };
}

// JS for popup

document.body.addEventListener('click', e => {
  if (e.target.classList.contains('img')) {
    const bg = window.getComputedStyle(e.target).backgroundImage;
    const url = bg.slice(5, -2); // extract URL

    popupImg.src = url;
    downloadBtn.href = url;

    popup.classList.add('active'); // trigger fade/scale in
  }
});

closeBtn.addEventListener('click', () => {
  popup.classList.remove('active'); // trigger fade/scale out
});

// close popup if clicking outside image, download, or close button
popup.addEventListener('click', e => {
  if (e.target !== popupImg && e.target !== downloadBtn && e.target !== closeBtn) {
    popup.classList.remove('active');
  }
});
