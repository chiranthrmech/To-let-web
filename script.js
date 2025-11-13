const rooms = [
  {
    title: "1BHK – 1st Floor",
    desc: "Spacious room with common bathroom",
    rent: "₹10,000/month",
    lease: "", // No lease for this one
    contact: "+91 9980518692",
    img: "images/room1/1.jpg",
    imgs: ["images/room1/1.jpg", "images/room1/2.jpg", "images/room1/3.jpg"],
    status: "available"
  },
  {
    title: "2BHK – Ground Floor",
    desc: "Hall with master bedroom and one room with common bathroom",
    rent: "₹15,000/month",
    lease: "₹15,00,000 for 2 years (lease option available)", // <--- Lease present!
    contact: "+91 9980518692",
    img: "images/room2/1.jpg",
    imgs: ["images/room2/1.jpg", "images/room2/2.jpg"],
    status: "available"
  },
  {
    title: "Single room – Fourth Floor",
    desc: "One room with open space and outdoor washing unit",
    rent: "₹15,000/month",
    lease: "", // No lease for this one
    contact: "+91 9980518692",
    img: "images/room3/1.jpg",
    imgs: ["images/room3/1.jpg", "images/room3/2.jpg", "images/room3/3.jpg"],
    status: "available"
  }
];

// For quick WhatsApp chat prepend both contact numbers
const WHATSAPP_CONTACTS = ["919980518692", "919731060016"];

const roomList = document.getElementById('roomList');
const searchBox = document.getElementById('searchBox');

// Room gallery
let modal = document.getElementById('modal');
let modalImg = document.getElementById('modalImg');
let captionText = document.getElementById('caption');
let prevBtn = document.getElementById('prevImg');
let nextBtn = document.getElementById('nextImg');
let closeBtn = document.getElementById('modalClose');
let currentGallery = [], currentImgIdx = 0;

// Render rooms
function displayRooms(filteredRooms) {
  roomList.innerHTML = '';
  filteredRooms.forEach((room, idx) => {
    const statusClass = room.status === 'available' ? 'available' : 'not-available';
    let whatsappLinks = WHATSAPP_CONTACTS.map(num =>
      `<a href="https://wa.me/${num}" target="_blank">Chat on WhatsApp (${num.slice(-10)})</a>`
    ).join(" &nbsp;|&nbsp; ");
    // Add lease line if lease property is non-empty
    const leaseLine = room.lease ? `<p class="lease">🏷️ <b>Lease:</b> ${room.lease}</p>` : "";

    roomList.innerHTML += `
      <div class="room-card" data-roomidx="${idx}">
        <img src="${room.img}" alt="${room.title}">
        <div class="room-info">
          <h2>${room.title} <span class="${statusClass}">${room.status.toUpperCase()}</span></h2>
          <p>${room.desc}</p>
          <p class="rent">${room.rent}</p>
          ${leaseLine}
          <p>📞 ${whatsappLinks}</p>
        </div>
      </div>
    `;
  });

  // Add click listeners for gallery
  Array.from(document.getElementsByClassName('room-card')).forEach(card => {
    card.onclick = function() {
      let i = parseInt(this.getAttribute("data-roomidx"));
      openGallery(i, 0);
    }
  });
}

// Gallery modal logic
function openGallery(roomIdx, imgIdx) {
  currentGallery = rooms[roomIdx].imgs;
  currentImgIdx = imgIdx;
  showModalImg();
  modal.style.display = "block";
  captionText.textContent = rooms[roomIdx].title;
}

function showModalImg() {
  modalImg.src = currentGallery[currentImgIdx];
}

prevBtn.onclick = function() {
  if (currentImgIdx > 0) currentImgIdx--;
  else currentImgIdx = currentGallery.length -1; // wrap
  showModalImg();
};
nextBtn.onclick = function() {
  if (currentImgIdx < currentGallery.length - 1) currentImgIdx++;
  else currentImgIdx = 0; // wrap
  showModalImg();
};
closeBtn.onclick = function() { modal.style.display = "none"; }
window.onclick = function(event) {
  if (event.target == modal) modal.style.display = "none";
}

// Initial display
displayRooms(rooms);

// Search event
searchBox.addEventListener('keyup', (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = rooms.filter(room =>
    room.title.toLowerCase().includes(keyword) ||
    room.desc.toLowerCase().includes(keyword) ||
    room.rent.toLowerCase().includes(keyword) ||
    (room.lease && room.lease.toLowerCase().includes(keyword))
  );
  displayRooms(filtered);
});