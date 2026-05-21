let selectedFruit = null;
let originalSupplierData = null;

const fruits = [
  {
    name: "Apple",
    category: "Sweet",
    type: "Fresh Fruit",
    price: 40,
    unit: "kg",
    image: "https://cdn.shopify.com/s/files/1/2331/3573/products/Fresh-Royal-Gala-Apples-from-france_267873c2-d117-42b3-babf-c740ab2ddcb7.jpg?v=1506746289",
    description: "Apple is a healthy fruit rich in vitamins.",

    supplierInfo: {
      supplierName: "Ahmed Fruits",
      sinceWhen: "2018",
      city: "Cairo",
      contactPerson: "Ahmed Ali",
      phone: "01012345678"
    }
  },


    {
    name: "Orange",
    category: "Acidic",
    type: "Fresh Fruit",
    price: 37,
    unit: "kg",
    image: "https://tse3.mm.bing.net/th/id/OIP.0sOpIFqhR64OJHgkSTKvRQHaHa?w=980&h=980&rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "Oranges are a fruit rich in vitamin C.",

    supplierInfo: {
      supplierName: " Fruits King",
      sinceWhen: "2015",
      city: "Giza",
      contactPerson: "Hana Saeed",
      phone: "01222456787"
    }
  },


    {
    name: "Bannana",
    category: "Sweet",
    type: "Fresh Fruit",
    price: 20,
    unit: "kg",
    image: "https://media.istockphoto.com/id/1459343777/photo/ripe-yellow-bananas-and-pieces-if-peeled-banana-isolated-on-white-background.jpg?s=170667a&w=0&k=20&c=0TkQO4JT9M43ZjcMsIU24o7ei9-r6oDMS0HkYdtzRmo=",
    description: "Banana is a healthy fruit rich in potassium.",

    supplierInfo: {
      supplierName: "Fruits king",
      sinceWhen: "2015",
      city: "Giza",
      contactPerson: " Ali Elsayed",
      phone: "01125924678"
    }
  },


    {
    name: "Pineapple",
    category: "Acidic",
    type: "Fresh Fruit",
    price: 60,
    unit: "kg",
    image: "https://i0.wp.com/www.thedetoxlady.com/wp-content/uploads/2020/12/Best-Fruits-For-Detox-3.jpg?resize=1024%2C576&ssl=1",
    description: "Pineapple is a tropical fruit with a sweet and tangy flavor.",

    supplierInfo: {
      supplierName: "Tropical fruits",
      sinceWhen: "2022",
      city: "Alexandria",
      contactPerson: "Marria Ahmed",
      phone: "01199467123"
    }
  },



    {
    name: "Watermelon",
    category: "Mild",
    type: "Fresh Fruit",
    price: 65,
    unit: "kg",
    image: "https://cairofoodgroup.com/wp-content/uploads/2023/05/%D8%A8%D8%B7%D9%8A%D8%AE-%D8%A3%D8%AD%D9%85%D8%B1.png",
    description: "Watermelon is a juicy and refreshing fruit.",

    supplierInfo: {
      supplierName: "Tropical fruits",
      sinceWhen: "2022",
      city: "Alexandria",
      contactPerson: "fathi mohamed",
      phone: "01233749110"
    }
  },


  {
    name: "Mango",
    category: "Acidic",
    type: "Tropical Fruit",
    price: 55,
    unit: "kg",
    image: "https://i.pinimg.com/originals/08/8e/ae/088eaea64cf379c3c7d062dbcc0b1749.jpg",
    description: "Mango is sweet and tropical.",

    supplierInfo: {
      supplierName: "Mango House",
      sinceWhen: "2020",
      city: "Alexandria",
      contactPerson: "Mohamed Samy",
      phone: "01198765432"
    }
  }
];

const fruitList = document.getElementById("fruit-list");
const detail = document.getElementById("detail");
const search = document.getElementById("search");

function displayFruits(data) {
  fruitList.innerHTML = "";

  data.forEach(fruit => {

    const item = document.createElement("div");
    item.classList.add("fruit-item");

    item.innerHTML = `
      <img src="${fruit.image}" />
      <div>
        <h3>${fruit.name}</h3>
        <p>${fruit.category}</p>
        <p>${fruit.price} / ${fruit.unit}</p>
      </div>
    `;

    item.addEventListener("click", () => {
      showDetails(fruit);
    });

    fruitList.appendChild(item);
  });
}

function showDetails(fruit) {

  selectedFruit = fruit;
  originalSupplierData = {
  ...fruit.supplierInfo
};

  detail.innerHTML = `

    <img src="${fruit.image}" />

    <h2>${fruit.name}</h2>

    <p>${fruit.description}</p>

    <div class="tabs">

      <button class="tab-btn active" onclick="openTab('supplier')">
        Supplier Info
      </button>

      <button class="tab-btn" onclick="openTab('more')">
        More Data
      </button>

    </div>

 <div id="supplier" class="tab-content active-tab">

  <h3>Supplier Information</h3>

  <table class="supplier-table">

    <thead>
      <tr>
        <th>Supplier Name</th>
        <th>Since When</th>
        <th>City</th>
        <th>Contact Person</th>
        <th>Phone</th>
      </tr>
    </thead>

    <tbody>
      <tr>

        <td>
          <input type="text"
            id="supplierName"
            value="${fruit.supplierInfo.supplierName}">
        </td>

        <td>
          <input type="text"
            id="sinceWhen"
            value="${fruit.supplierInfo.sinceWhen}">
        </td>

        <td>
          <select id="city">

            <option ${fruit.supplierInfo.city === "Cairo" ? "selected" : ""}>
              Cairo
            </option>

            <option ${fruit.supplierInfo.city === "Alexandria" ? "selected" : ""}>
              Alexandria
            </option>

            <option ${fruit.supplierInfo.city === "Giza" ? "selected" : ""}>
              Giza
            </option>

          </select>
        </td>

        <td>
          <input type="text"
            id="contactPerson"
            value="${fruit.supplierInfo.contactPerson}">
        </td>

        <td>
          <input type="text"
            id="phone"
            value="${fruit.supplierInfo.phone}">
        </td>

      </tr>
    </tbody>

  </table>

  <div class="actions">

    <button onclick="saveData()">Save</button>

    <button onclick="cancelData()">Cancel</button>

  </div>

</div>

    <div id="more" class="tab-content">

      <h3>More Data</h3>

      <p><strong>Type:</strong> ${fruit.type}</p>

      <p><strong>Price/Unit:</strong> ${fruit.price} / ${fruit.unit}</p>

      <p><strong>Supplier Name:</strong> ${fruit.supplierInfo.supplierName}</p>

    </div>

  `;
}

search.addEventListener("input", (e) => {

  const value = e.target.value.toLowerCase();

  const filtered = fruits.filter(fruit =>
    fruit.name.toLowerCase().includes(value)
  );

  displayFruits(filtered);
});

displayFruits(fruits);

function openTab(tabId) {

  const tabs = document.querySelectorAll(".tab-content");

  tabs.forEach(tab => {
    tab.classList.remove("active-tab");
  });

  document.getElementById(tabId).classList.add("active-tab");

  const buttons = document.querySelectorAll(".tab-btn");

  buttons.forEach(btn => {
    btn.classList.remove("active");
  });

  event.target.classList.add("active");
}
function saveData() {

  selectedFruit.supplierInfo.supplierName =
    document.getElementById("supplierName").value;

  selectedFruit.supplierInfo.sinceWhen =
    document.getElementById("sinceWhen").value;

  selectedFruit.supplierInfo.city =
    document.getElementById("city").value;

  selectedFruit.supplierInfo.contactPerson =
    document.getElementById("contactPerson").value;

  selectedFruit.supplierInfo.phone =
    document.getElementById("phone").value;

  originalSupplierData = {
    ...selectedFruit.supplierInfo
  };

  alert("Data Saved Successfully");
  showDetails(selectedFruit);
}

function cancelData() {

  document.getElementById("supplierName").value =
    originalSupplierData.supplierName;

  document.getElementById("sinceWhen").value =
    originalSupplierData.sinceWhen;

  document.getElementById("city").value =
    originalSupplierData.city;

  document.getElementById("contactPerson").value =
    originalSupplierData.contactPerson;

  document.getElementById("phone").value =
    originalSupplierData.phone;

  alert("Changes Cancelled");
}