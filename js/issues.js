const searchIssue = document.getElementById("searchIssue");
const issueFilter = document.getElementById("issueFilter");

const issueAsset = document.getElementById("issueAsset");
const issueTitle = document.getElementById("issueTitle");
const issuePriority = document.getElementById("issuePriority");
const issuesTable = document.getElementById("issuesTable");

const modal = document.getElementById("issueModal");

const openBtn = document.getElementById("openIssueModal");

const form = document.getElementById("issueForm");

openBtn.addEventListener("click", () => {

    modal.style.display = "flex";

});

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

        form.reset();

    }

});

function loadAssetsDropdown() {

    const assets = getAssets();

    issueAsset.innerHTML =
        `<option value="">Select Asset</option>`;

    assets.forEach(asset => {

        issueAsset.innerHTML += `

        <option value="${asset.id}">

            ${asset.code} - ${asset.name}

        </option>

        `;

    });

}

loadAssetsDropdown();

loadIssues();

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const assets = getAssets();

    const asset = assets.find(item =>
        item.id == issueAsset.value
    );

    if (!asset) {

        alert("Please select an asset.");

        return;

    }

    const issues = getIssues();

    const issue = {

        id: Date.now(),

        assetId: asset.id,

        code: asset.code,

        name: asset.name,

        title: issueTitle.value,

        priority: issuePriority.value,

        status: "Open",

        date: new Date().toLocaleDateString()

    };

    issues.push(issue);

    saveIssues(issues);

    asset.status = "Issue Reported";

    saveAssets(assets);

    form.reset();

    modal.style.display = "none";

    loadIssues();

    alert("Issue Reported Successfully.");

});

function loadIssues() {

    renderIssues(getIssues());

}

function renderIssues(issues) {

    issuesTable.innerHTML = "";

    if (issues.length === 0) {

        issuesTable.innerHTML = `

        <tr>

            <td colspan="7" style="text-align:center">

                No Issues Found

            </td>

        </tr>

        `;

        return;

    }

    issues.forEach(issue => {

        issuesTable.innerHTML += `

        <tr>

            <td>${issue.code}</td>

            <td>${issue.name}</td>

            <td>${issue.title}</td>

            <td>
            <span class="priority-${issue.priority.toLowerCase()}">
                ${issue.priority}
            </span>
                </td>

            <td>

                <span class="${issue.status === "Resolved" ? "success" : "danger"}">

                    ${issue.status}

                </span>

            </td>

            <td>${issue.date}</td>

            <td>

                ${issue.status !== "Resolved"

                ?

                `<button
                    class="resolve-btn"
                    onclick="resolveIssue(${issue.id})">

                    Resolve

                    </button>`

                :

                ""

            }

            </td>

        </tr>

        `;

    });

}

searchIssue.addEventListener("input", filterIssues);

issueFilter.addEventListener("change", filterIssues);

function filterIssues() {

    const keyword = searchIssue.value.toLowerCase();

    const status = issueFilter.value;

    const issues = getIssues();

    const filtered = issues.filter(issue => {

        const matchSearch =

            issue.code.toLowerCase().includes(keyword)

            ||

            issue.name.toLowerCase().includes(keyword)

            ||

            issue.title.toLowerCase().includes(keyword);

        const matchStatus =

            status === "All"

            ||

            issue.status === status;

        return matchSearch && matchStatus;

    });

    renderIssues(filtered);

}

function resolveIssue(id) {

    const issues = getIssues();

    const assets = getAssets();

    const issue = issues.find(item => item.id === id);

    if (!issue) return;

    issue.status = "Resolved";

    const asset = assets.find(item => item.id === issue.assetId);

    if (asset) {

        asset.status = "Operational";

    }

    saveIssues(issues);

    saveAssets(assets);

    loadIssues();

}