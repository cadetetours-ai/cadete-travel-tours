
const whatsapp = "258823905132";

const tabs = document.querySelectorAll(".tab");
const serviceType = document.getElementById("serviceType");
const bookingForm = document.getElementById("bookingForm");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const langBtn = document.getElementById("langBtn");

if (serviceType && bookingForm) {
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      serviceType.value = tab.dataset.type;
    });
  });

  bookingForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const typeNames = {
      hotel: "Reserva de Hotel",
      transfer: "Transfer",
      combo: "Hotel + Transfer",
      tour: "Tour / Pacote Turístico"
    };

    const getValue = id =>
      document.getElementById(id)?.value.trim() || "";

    const type = typeNames[serviceType.value] || "Reserva";
    const destination = getValue("destination");
    const arrival = getValue("arrival");
    const departure = getValue("departure") || "Não informado";
    const people = getValue("people");
    const name = getValue("name");
    const phone = getValue("phone");
    const email = getValue("email") || "Não informado";
    const notes = getValue("notes") || "Sem observações";

    const message =
`Olá SOFALINK TRAVEL & SERVICES! 👋

Quero solicitar uma *${type}*.

👤 Nome: ${name}
📞 Telefone/WhatsApp: ${phone}
📧 E-mail: ${email}
📍 Destino: ${destination}
📅 Chegada: ${arrival}
📅 Saída: ${departure}
👥 Pessoas: ${people}
📝 Observações: ${notes}

Peço, por favor, a confirmação da disponibilidade e do preço.`;

    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  });
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = mainNav.style.display === "flex";

    mainNav.style.display = open ? "" : "flex";

    if (!open) {
      mainNav.style.position = "absolute";
      mainNav.style.top = "70px";
      mainNav.style.left = "0";
      mainNav.style.right = "0";
      mainNav.style.background = "#fff";
      mainNav.style.padding = "20px";
      mainNav.style.flexDirection = "column";
      mainNav.style.boxShadow = "0 10px 20px #0002";
    }
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 950) {
        mainNav.style.display = "";
      }
    });
  });
}

let english = false;

if (langBtn) {
  langBtn.addEventListener("click", () => {
    english = !english;
    langBtn.textContent = english ? "PT" : "EN";

    document.querySelectorAll("[data-pt]").forEach(el => {
      el.innerHTML = english ? el.dataset.en : el.dataset.pt;
    });
  });
}

document.querySelectorAll('input[type="date"]').forEach(input => {
  input.addEventListener("change", () => {
    const arrival = document.getElementById("arrival")?.value;
    const departure = document.getElementById("departure")?.value;

    if (arrival && departure && departure < arrival) {
      alert("A data de saída não pode ser anterior à data de chegada.");
      input.value = "";
    }
  });
});
