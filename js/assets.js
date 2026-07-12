// ===============================
// DOM Elements
// ===============================

const table = document.getElementById("assetsTable");
const modal = document.getElementById("assetModal");
const openModalBtn = document.getElementById("openModal");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

let editingId = null;

const assetForm = document.getElementById("assetForm");

const assetCode = document.getElementById("assetCode");
const assetName = document.getElementById("assetName");
const assetCategory = document.getElementById("assetCategory");
const assetLocation = document.getElementById("assetLocation");
const assetStatus = document.getElementById("assetStatus");

// ===============================
// Initial Load
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    initializeStorage();

    loadAssets();

});

// ===============================
// Load Assets
// ===============================

function loadAssets() {

    const assets = getAssets();

    renderTable(assets);

}

// ===============================
// Render Table
// ===============================

function renderTable(assets) {

    table.innerHTML = "";

    if (assets.length === 0) {

        table.innerHTML = `

        <tr>

            <td colspan="6" style="text-align:center; padding:30px;">

                No Assets Found

            </td>

        </tr>

        `;

        return;

    }

    assets.forEach(asset => {

        table.innerHTML += `

        <tr>

            <td>${asset.code}</td>

            <td>${asset.name}</td>

            <td>${asset.category}</td>

            <td>${asset.location}</td>

            <td>

                <span class="${getStatusClass(asset.status)}">

                    ${asset.status}

                </span>

            </td>

            <td>

            <button
            class="edit-btn"
            onclick="editAsset(${asset.id})">
            
            <i class="fa-solid fa-pen"></i>
            
            </button>
            
            <button
            class="delete-btn"
            onclick="deleteAsset(${asset.id})">
            
            <i class="fa-solid fa-trash"></i>
            
            </button>
            
            </td>

        </tr>

        `;

    });

}

// ===============================
// Status Badge
// ===============================

function getStatusClass(status) {

    switch (status) {

        case "Operational":
            return "success";

        case "Issue Reported":
            return "danger";

        case "Under Maintenance":
            return "warning";

        default:
            return "primary";

    }

}

// ===============================
// Search Assets
// ===============================

searchInput.addEventListener("input", filterAssets);

// ===============================
// Status Filter
// ===============================

statusFilter.addEventListener("change", filterAssets);

// ===============================
// Combined Filter
// ===============================

function filterAssets() {

    const keyword = searchInput.value.toLowerCase().trim();

    const status = statusFilter.value;

    let assets = getAssets();

    assets = assets.filter(asset => {

        const matchKeyword =

            asset.name.toLowerCase().includes(keyword)

            ||

            asset.code.toLowerCase().includes(keyword)

            ||

            asset.category.toLowerCase().includes(keyword)

            ||

            asset.location.toLowerCase().includes(keyword);

        const matchStatus =

            status === "All"

            ||

            asset.status === status;

        return matchKeyword && matchStatus;

    });

    renderTable(assets);

}

// ===============================
// Modal Controls
// ===============================

openModalBtn.addEventListener("click", () => {

    modal.style.display = "flex";

});

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

        assetForm.reset();

        editingId = null;

        document.querySelector("#assetForm h2").textContent =
        "Add New Asset";

        assetForm.querySelector("button").textContent =
        "Save Asset";

    }

});

// ===============================
// Add Asset
// ===============================

assetForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const code = assetCode.value.trim();
    const name = assetName.value.trim();
    const category = assetCategory.value.trim();
    const location = assetLocation.value.trim();
    const status = assetStatus.value;

    if (!code || !name || !category || !location) {

        alert("Please fill all fields.");

        return;

    }

    let assets = getAssets();

    const duplicate = assets.some(asset =>
        asset.code.toLowerCase() === code.toLowerCase()
    );

    if (duplicate) {

        alert("Asset Code already exists.");

        return;

    }

    const newAsset = {

        id: Date.now(),

        code,

        name,

        category,

        location,

        status,

        lastService: new Date().toISOString().split("T")[0],

        nextService: ""

    };

    if (editingId === null) {

        assets.push(newAsset);

    } else {

        const index = assets.findIndex(asset => asset.id === editingId);

        assets[index] = {

            ...assets[index],

            code,
            name,
            category,
            location,
            status

        };

        editingId = null;

    }

    saveAssets(assets);

    loadAssets();

    modal.style.display = "none";

    assetForm.reset();

    editingId = null;
    
    document.querySelector("#assetForm h2").textContent =
    "Add New Asset";
    
    assetForm.querySelector("button").textContent =
    "Save Asset";
    
    alert("Asset Added Successfully.");
});

function editAsset(id) {

    const assets = getAssets();

    const asset = assets.find(item => item.id === id);

    if (!asset) return;

    editingId = id;

    assetCode.value = asset.code;

    assetName.value = asset.name;

    assetCategory.value = asset.category;

    assetLocation.value = asset.location;

    assetStatus.value = asset.status;

    document.querySelector("#assetForm h2").textContent =
        "Edit Asset";

    assetForm.querySelector("button").textContent =
        "Update Asset";

    modal.style.display = "flex";

}

function deleteAsset(id){

    const confirmDelete = confirm(
        "Delete this asset?"
    );

    if(!confirmDelete){

        return;

    }

    let assets = getAssets();

    assets = assets.filter(asset => asset.id !== id);

    saveAssets(assets);

    loadAssets();

}