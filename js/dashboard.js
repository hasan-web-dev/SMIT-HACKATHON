document.addEventListener("DOMContentLoaded", () => {

    loadDashboard();

});

function loadDashboard() {

    const assets = getAssets();
    const issues = getIssues();

    const totalAssets = assets.length;

    const operationalAssets = assets.filter(asset =>
        asset.status === "Operational"
    ).length;

    const maintenanceAssets = assets.filter(asset =>
        asset.status === "Under Maintenance"
    ).length;

    document.getElementById("totalAssets").textContent = totalAssets;

    document.getElementById("operationalAssets").textContent = operationalAssets;

    document.getElementById("maintenanceAssets").textContent = maintenanceAssets;

    document.getElementById("reportedIssues").textContent = issues.length;

    renderAssetsTable(assets);

}

function renderAssetsTable(assets) {

    const table = document.getElementById("assetTable");

    table.innerHTML = "";

    assets.forEach(asset => {

        table.innerHTML += `

        <tr>

            <td>${asset.code}</td>

            <td>${asset.name}</td>

            <td>

                <span class="badge ${getStatusClass(asset.status)}">

                    ${asset.status}

                </span>

            </td>

        </tr>

        `;

    });

}

function getStatusClass(status){

    switch(status){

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

const issues = getIssues();

document.getElementById("reportedIssues").textContent =
issues.filter(issue=>issue.status!=="Resolved").length;