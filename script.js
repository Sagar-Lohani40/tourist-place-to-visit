const data = {
  january: [
    {
      name: "Goa, India",
      budget: "₹20,000 - ₹30,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Baga_Beach%2C_Goa.jpg"
    },
    {
      name: "Dubai, UAE",
      budget: "₹50,000 - ₹70,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Burj_Khalifa.jpg"
    }
  ],
  february: [
    {
      name: "Jaipur, India",
      budget: "₹15,000 - ₹25,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Hawa_Mahal_2011.jpg"
    },
    {
      name: "Bali, Indonesia",
      budget: "₹40,000 - ₹60,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/3/31/Bali_pura_ulun_danu_bratan.jpg"
    }
  ],
  march: [
    {
      name: "Kerala, India",
      budget: "₹20,000 - ₹35,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Kerala_Backwaters.jpg"
    },
    {
      name: "Phuket, Thailand",
      budget: "₹35,000 - ₹55,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Patong_Beach.jpg"
    }
  ],
  april: [
    {
      name: "Shimla, India",
      budget: "₹15,000 - ₹25,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Christ_Church%2C_Shimla.jpg"
    },
    {
      name: "Tokyo, Japan",
      budget: "₹60,000 - ₹90,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Tokyo_Montage_2015.jpg"
    }
  ],
  may: [
    {
      name: "Manali, India",
      budget: "₹18,000 - ₹28,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Manali_Himachal_Pradesh.jpg"
    },
    {
      name: "Switzerland",
      budget: "₹1,50,000 - ₹2,00,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Zermatt_matterhorn.jpg"
    }
  ],
  june: [
    {
      name: "Ladakh, India",
      budget: "₹25,000 - ₹35,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Pangong_Tso_Lake_Ladakh.jpg"
    },
    {
      name: "Iceland",
      budget: "₹1,20,000 - ₹1,80,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Iceland_Gullfoss.jpg"
    }
  ],
  july: [
    {
      name: "Coorg, India",
      budget: "₹18,000 - ₹25,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Abbey_Falls_Coorg.jpg"
    },
    {
      name: "Malaysia",
      budget: "₹40,000 - ₹55,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Kuala_Lumpur_City_Centre.jpg"
    }
  ],
  august: [
    {
      name: "Andaman & Nicobar",
      budget: "₹25,000 - ₹35,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/52/Radhanagar_beach_Havelock_island.jpg"
    },
    {
      name: "Vietnam",
      budget: "₹30,000 - ₹50,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/0/08/Ha_Long_Bay%2C_Vietnam.jpg"
    }
  ],
  september: [
    {
      name: "Udaipur, India",
      budget: "₹15,000 - ₹25,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/7/73/Udaipur_City_Palace.jpg"
    },
    {
      name: "South Africa",
      budget: "₹70,000 - ₹1,00,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Table_Mountain_from_Bloubergstrand.jpg"
    }
  ],
  october: [
    {
      name: "Darjeeling, India",
      budget: "₹20,000 - ₹30,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Darjeeling_town.jpg"
    },
    {
      name: "New Zealand",
      budget: "₹1,00,000 - ₹1,50,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Queenstown_New_Zealand.jpg"
    }
  ],
  november: [
    {
      name: "Varanasi, India",
      budget: "₹12,000 - ₹20,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/3/30/Varanasi_Ganga_Aarti.jpg"
    },
    {
      name: "Thailand",
      budget: "₹30,000 - ₹45,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/3/30/Wat_Phra_That_Doi_Suthep.jpg"
    }
  ],
  december: [
    {
      name: "Auli, India",
      budget: "₹20,000 - ₹30,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Auli_view.jpg"
    },
    {
      name: "Europe Tour",
      budget: "₹1,00,000 - ₹2,00,000",
      image: "https://upload.wikimedia.org/wikipedia/commons/0/03/Colosseum_in_Rome%2C_Italy_-_April_2007.jpg"
    }
  ]
};

document.getElementById("monthSelect").addEventListener("change", function () {
  const selectedMonth = this.value.toLowerCase();
  const resultDiv = document.getElementById("results");
  resultDiv.innerHTML = "";

  if (data[selectedMonth]) {
    data[selectedMonth].forEach(place => {
      const div = document.createElement("div");
      div.className = "place";
      div.innerHTML = `
        <img src="${place.image}" alt="${place.name}">
        <div class="info">
          <strong>${place.name}</strong><br>
          Approx Budget: ${place.budget}
        </div>
      `;
      resultDiv.appendChild(div);
    });
  } else {
    resultDiv.innerHTML = "<p>Please select a valid month.</p>";
  }
});
