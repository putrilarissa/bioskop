const seatMap = document.getElementById("seatMap");
const selectedSeatsEl = document.getElementById("selectedSeats");
const ticketCountEl = document.getElementById("ticketCount");
const subtotalEl = document.getElementById("subtotal");
const serviceFeeEl = document.getElementById("serviceFee");
const totalEl = document.getElementById("total");
const bookButton = document.getElementById("bookButton");

const VIP_PRICE = 80000;
const REGULAR_PRICE = 45000;
const SERVICE_FEE = 5000;
const MAX_TICKETS = 6;

// Kursi yang sudah terisi dibuat tetap agar simulasi pemilihan kursi terlihat nyata.
const occupiedSeats = ["A3", "B6", "C2", "D5", "E1", "F7"];
const selectedSeats = [];

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(amount);
}

function getSeatPrice(seatCode) {
  const row = seatCode.charAt(0);
  return ["A", "B", "C"].includes(row) ? VIP_PRICE : REGULAR_PRICE;
}

function renderSeats() {
  const rows = ["A", "B", "C", "D", "E", "F"];
  const columns = [1, 2, 3, 4, 5, 6, 7, 8];

  rows.forEach((row) => {
    columns.forEach((column) => {
      // Lorong tengah dibuat setelah kursi nomor 4.
      if (column === 5) {
        const aisle = document.createElement("span");
        aisle.className = "seat aisle";
        seatMap.appendChild(aisle);
      }

      const seatCode = `${row}${column}`;
      const seat = document.createElement("button");
      seat.type = "button";
      seat.className = "seat";
      seat.textContent = seatCode;
      seat.setAttribute("aria-label", `Kursi ${seatCode}`);

      if (occupiedSeats.includes(seatCode)) {
        seat.classList.add("occupied");
        seat.disabled = true;
        seat.title = "Kursi sudah terisi";
      } else {
        seat.title = `Kursi ${seatCode} - ${formatRupiah(getSeatPrice(seatCode))}`;
        seat.addEventListener("click", () => toggleSeat(seatCode));
      }

      seatMap.appendChild(seat);
    });
  });
}

function toggleSeat(seatCode) {
  const existingIndex = selectedSeats.indexOf(seatCode);

  if (existingIndex >= 0) {
    selectedSeats.splice(existingIndex, 1);
  } else {
    if (selectedSeats.length >= MAX_TICKETS) {
      alert(`Maksimal pemesanan adalah ${MAX_TICKETS} tiket.`);
      return;
    }
    selectedSeats.push(seatCode);
  }

  updateBooking();
}

function updateBooking() {
  document.querySelectorAll(".seat:not(.occupied)").forEach((seat) => {
    seat.classList.toggle("selected", selectedSeats.includes(seat.textContent));
    seat.setAttribute("aria-pressed", selectedSeats.includes(seat.textContent));
  });

  const count = selectedSeats.length;
  const subtotal = selectedSeats.reduce((sum, seat) => sum + getSeatPrice(seat), 0);
  const serviceFee = count * SERVICE_FEE;
  const total = subtotal + serviceFee;

  selectedSeatsEl.textContent = count
    ? selectedSeats.slice().sort().join(", ")
    : "Belum ada kursi";
  ticketCountEl.textContent = `${count} tiket`;
  subtotalEl.textContent = formatRupiah(subtotal);
  serviceFeeEl.textContent = formatRupiah(serviceFee);
  totalEl.textContent = formatRupiah(total);
  bookButton.disabled = count === 0;
}

bookButton.addEventListener("click", () => {
  const name = document.getElementById("buyerName").value.trim();
  const email = document.getElementById("buyerEmail").value.trim();

  if (!name || !email) {
    alert("Silakan isi nama lengkap dan email terlebih dahulu.");
    return;
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValid) {
    alert("Format email belum benar. Contoh: nama@email.com");
    return;
  }

  const subtotal = selectedSeats.reduce((sum, seat) => sum + getSeatPrice(seat), 0);
  const total = subtotal + selectedSeats.length * SERVICE_FEE;
  document.getElementById("confirmationText").textContent =
    `Terima kasih, ${name}. Kamu memilih kursi ${selectedSeats.slice().sort().join(", ")} (${selectedSeats.length} tiket). Detail simulasi dikirim ke ${email}.`;
  document.getElementById("confirmationTotal").textContent = formatRupiah(total);
  document.getElementById("successModal").classList.add("show");
  document.getElementById("successModal").setAttribute("aria-hidden", "false");
});

document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("successModal").classList.remove("show");
  document.getElementById("successModal").setAttribute("aria-hidden", "true");
});

renderSeats();
updateBooking();
