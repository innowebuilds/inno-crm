const $ = (id) => document.getElementById(id);
const fmt = (n) => "$" + Number(n || 0).toLocaleString();
let current = "dashboard";

const DEMO_EMAIL = "innowebbuilds@gmail.com";
const DEMO_PASSWORD = "IWB@2026Demo";

const toast = (text) => {
  const el = $("toast");
  el.textContent = text;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
};

const meta = {
  dashboard: ["Dashboard", "Business performance overview."],
  leads: ["Leads", "Instagram, WhatsApp, Meta and Google opportunities."],
  projects: ["Projects", "Website production and delivery pipeline."],
  billing: ["Billing", "Invoices, deposits and installments."],
  agents: ["Agents", "Create team logins and manage access."],
  services: ["Services", "IWB service catalogue and pricing."],
  integrations: ["Integrations", "Meta and Google Ads lead webhooks."]
};

const fields = {
  leads: [
    ["client_name", "Client name"],
    ["email", "Email", "email"],
    ["phone", "Phone"],
    ["country", "Country"],
    ["website", "Website"],
    ["business_industry", "Business industry"],
    ["service_id", "Service ID", "number"],
    ["budget_min", "Budget min", "number"],
    ["budget_max", "Budget max", "number"],
    ["deadline", "Deadline", "date"],
    [
      "decision_maker",
      "Decision maker",
      "select",
      ["yes", "no", "unknown"]
    ],
    [
      "source",
      "Lead source",
      "select",
      [
        "instagram",
        "whatsapp",
        "meta_ads",
        "google_ads",
        "referral",
        "website",
        "other"
      ]
    ],
    [
      "stage",
      "Stage",
      "select",
      [
        "new",
        "whatsapp",
        "discovery",
        "qualified",
        "quotation",
        "negotiation",
        "won",
        "lost"
      ]
    ],
    [
      "priority",
      "Priority",
      "select",
      ["low", "medium", "high", "hot"]
    ],
    ["assigned_to", "Agent ID", "number"],
    ["notes", "Notes", "textarea"]
  ],

  projects: [
    ["client_id", "Client ID", "number"],
    ["lead_id", "Lead ID", "number"],
    ["service_id", "Service ID", "number"],
    ["project_name", "Project name"],
    [
      "platform",
      "Platform",
      "select",
      ["wordpress", "shopify", "custom", "other"]
    ],
    [
      "stage",
      "Stage",
      "select",
      [
        "not_started",
        "planning",
        "waiting_content",
        "design",
        "development",
        "internal_review",
        "client_review",
        "revisions",
        "ready_launch",
        "completed",
        "on_hold",
        "cancelled"
      ]
    ],
    ["assigned_web", "Web agent ID", "number"],
    ["assigned_content", "Content agent ID", "number"],
    ["start_date", "Start date", "date"],
    ["deadline", "Deadline", "date"],
    ["progress", "Progress %", "number"],
    [
      "hosting_provider",
      "Hosting",
      "select",
      ["hostinger", "godaddy", "aws", "bluehost", "other"]
    ],
    ["domain_name", "Domain"],
    ["staging_url", "Staging URL"],
    ["live_url", "Live URL"],
    ["notes", "Notes", "textarea"]
  ],

  invoices: [
    ["client_id", "Client ID", "number"],
    ["project_id", "Project ID", "number"],
    ["invoice_number", "Invoice number"],
    ["total_amount", "Total amount", "number"],
    ["paid_amount", "Paid amount", "number"],
    ["currency", "Currency"],
    [
      "payment_method",
      "Payment method",
      "select",
      ["cash", "whish", "omt", "bank", "other"]
    ],
    ["issue_date", "Issue date", "date"],
    ["due_date", "Due date", "date"],
    [
      "status",
      "Status",
      "select",
      ["draft", "sent", "partial", "paid", "overdue", "cancelled"]
    ],
    ["notes", "Notes", "textarea"]
  ],

  users: [
    ["name", "Name"],
    ["email", "Email", "email"],
    ["phone", "Phone"],
    ["role_id", "Role ID", "number"],
    [
      "department",
      "Department",
      "select",
      ["management", "sales", "content", "web", "accounting"]
    ],
    ["password", "Password", "password"],
    ["status", "Status", "select", ["active", "inactive"]]
  ]
};

const defaultData = {
  leads: [
    {
      id: 1,
      client_name: "Nour Haddad",
      email: "nour@example.com",
      phone: "+96170111222",
      source: "instagram",
      stage: "discovery",
      budget_min: 400,
      budget_max: 600,
      priority: "high"
    },
    {
      id: 2,
      client_name: "Adam Trading",
      email: "info@adamtrading.com",
      phone: "+96171123456",
      source: "referral",
      stage: "quotation",
      budget_min: 500,
      budget_max: 900,
      priority: "hot"
    }
  ],

  projects: [
    {
      id: 1,
      project_name: "Adam Trading Store",
      stage: "development",
      platform: "shopify",
      hosting_provider: "hostinger",
      progress: 65
    },
    {
      id: 2,
      project_name: "Nour Consulting Website",
      stage: "design",
      platform: "wordpress",
      hosting_provider: "godaddy",
      progress: 30
    }
  ],

  invoices: [
    {
      id: 1,
      invoice_number: "IWB-1001",
      client_id: 1,
      total_amount: 500,
      paid_amount: 250,
      due_date: "2026-08-01",
      status: "partial"
    },
    {
      id: 2,
      invoice_number: "IWB-1002",
      client_id: 2,
      total_amount: 750,
      paid_amount: 750,
      due_date: "2026-07-10",
      status: "paid"
    }
  ],

  installments: [
    {
      id: 1,
      invoice_id: 1,
      amount: 250,
      due_date: "2026-08-01",
      payment_method: "whish",
      status: "pending"
    },
    {
      id: 2,
      invoice_id: 2,
      amount: 375,
      due_date: "2026-07-01",
      payment_method: "cash",
      status: "paid"
    }
  ],

  users: [
    {
      id: 1,
      name: "Yehya Chehimi",
      email: DEMO_EMAIL,
      phone: "79122978",
      role_name: "CEO",
      department: "management",
      status: "active",
      last_login_at: "Demo account"
    },
    {
      id: 2,
      name: "Sales Agent",
      email: "sales@iwb.demo",
      phone: "",
      role_name: "Sales",
      department: "sales",
      status: "active",
      last_login_at: "Never"
    }
  ],

  services: [
    {
      id: 1,
      name: "Informative Website",
      base_price: 400,
      is_custom_price: 0,
      delivery_days_min: 10,
      delivery_days_max: 15,
      payment_terms: "50% deposit, 50% before launch",
      deliverables:
        "5 pages, mobile responsive, contact form, basic SEO"
    },
    {
      id: 2,
      name: "E-commerce Website",
      base_price: 500,
      is_custom_price: 0,
      delivery_days_min: 10,
      delivery_days_max: 15,
      payment_terms: "50% deposit, 50% before launch",
      deliverables:
        "15 products, mobile responsive, contact form, basic SEO"
    },
    {
      id: 3,
      name: "Website Content",
      base_price: 0,
      is_custom_price: 1,
      payment_terms: "Customized",
      deliverables: "Customized content scope"
    },
    {
      id: 4,
      name: "Website Maintenance",
      base_price: 0,
      is_custom_price: 1,
      payment_terms: "Customized",
      deliverables: "Customized maintenance scope"
    }
  ]
};

function loadData() {
  const saved = localStorage.getItem("iwb_crm_demo_data");

  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (error) {
      console.error("Invalid saved CRM data:", error);
    }
  }

  localStorage.setItem(
    "iwb_crm_demo_data",
    JSON.stringify(defaultData)
  );

  return JSON.parse(JSON.stringify(defaultData));
}

let db = loadData();

const saveData = () => {
  localStorage.setItem("iwb_crm_demo_data", JSON.stringify(db));
};

function showLogin() {
  $("loginView").classList.remove("hidden");
  $("app").classList.add("hidden");
}

function showApp() {
  $("loginView").classList.add("hidden");
  $("app").classList.remove("hidden");
  go("dashboard");
}

$("loginForm").onsubmit = (event) => {
  event.preventDefault();

  const data = Object.fromEntries(
    new FormData(event.target)
  );

  if (
    data.email === DEMO_EMAIL &&
    data.password === DEMO_PASSWORD
  ) {
    localStorage.setItem("iwb_demo_logged_in", "true");
    showApp();
    toast("Welcome to IWB CRM");
    return;
  }

  toast("Incorrect email or password");
};

$("logoutBtn").onclick = () => {
  localStorage.removeItem("iwb_demo_logged_in");
  showLogin();
};

$("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
};

document.querySelectorAll(".nav").forEach((button) => {
  button.onclick = () => go(button.dataset.page);
});

$("modalClose").onclick = () => {
  $("modal").classList.add("hidden");
};

async function go(page) {
  current = page;

  document.querySelectorAll(".nav").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  document.querySelectorAll(".page").forEach((section) => {
    section.classList.toggle(
      "active",
      section.id === page
    );
  });

  $("pageTitle").textContent = meta[page][0];
  $("pageSub").textContent = meta[page][1];

  $("primaryAction").textContent =
    page === "agents"
      ? "+ Add Agent"
      : page === "projects"
        ? "+ New Project"
        : page === "billing"
          ? "+ New Invoice"
          : "+ New Lead";

  $("primaryAction").onclick = () => {
    const formType =
      page === "agents"
        ? "users"
        : page === "projects"
          ? "projects"
          : page === "billing"
            ? "invoices"
            : "leads";

    openForm(formType);
  };

  render(page);
}

function badge(status) {
  const style = [
    "paid",
    "won",
    "completed",
    "active"
  ].includes(status)
    ? "green"
    : [
        "overdue",
        "lost",
        "cancelled"
      ].includes(status)
      ? "red"
      : "orange";

  return `
    <span class="badge ${style}">
      ${String(status || "").replaceAll("_", " ")}
    </span>
  `;
}

function table(headers, rows) {
  return `
    <div class="table">
      <table>
        <thead>
          <tr>
            ${headers
              .map((header) => `<th>${header}</th>`)
              .join("")}
          </tr>
        </thead>
        <tbody>
          ${rows.join("")}
        </tbody>
      </table>
    </div>
  `;
}

function render(page) {
  if (page === "dashboard") {
    const revenue = db.invoices.reduce(
      (sum, item) =>
        sum + Number(item.paid_amount || 0),
      0
    );

    const outstanding = db.invoices.reduce(
      (sum, item) =>
        sum +
        Math.max(
          0,
          Number(item.total_amount || 0) -
            Number(item.paid_amount || 0)
        ),
      0
    );

    const activeProjects = db.projects.filter(
      (item) =>
        !["completed", "cancelled"].includes(item.stage)
    ).length;

    const monthly = [
      { month: "May", billed: 400 },
      { month: "Jun", billed: 500 },
      { month: "Jul", billed: 750 }
    ];

    $("dashboard").innerHTML = `
      <div class="kpis">
        <div class="kpi">
          <span>Leads</span>
          <strong>${db.leads.length}</strong>
          <small>Sales pipeline</small>
        </div>

        <div class="kpi">
          <span>Active projects</span>
          <strong>${activeProjects}</strong>
          <small>Delivery</small>
        </div>

        <div class="kpi">
          <span>Revenue received</span>
          <strong>${fmt(revenue)}</strong>
          <small>USD</small>
        </div>

        <div class="kpi">
          <span>Outstanding</span>
          <strong>${fmt(outstanding)}</strong>
          <small>Invoices</small>
        </div>
      </div>

      <div class="grid2">
        <div class="card">
          <h3>Revenue chart</h3>
          ${bars(monthly)}
        </div>

        <div class="card">
          <h3>IWB workflow</h3>

          <p>
            Instagram → WhatsApp → Discovery →
            Quotation → Deposit → Development →
            Revisions → Final Payment → Launch
          </p>

          <p>
            ${badge("active")}
            GitHub Pages demo mode
          </p>
        </div>
      </div>
    `;
  }

  if (page === "leads") {
    const rows = db.leads.map(
      (item) => `
        <tr>
          <td>
            <b>${item.client_name}</b>
            <br>
            <small>${item.email || ""}</small>
          </td>

          <td>${item.phone || "-"}</td>
          <td>${item.source || "-"}</td>
          <td>${badge(item.stage)}</td>

          <td>
            ${fmt(item.budget_min)}
            –
            ${fmt(item.budget_max)}
          </td>

          <td>${badge(item.priority)}</td>
        </tr>
      `
    );

    $("leads").innerHTML = `
      <div class="card">
        <h3>Lead pipeline</h3>

        ${table(
          [
            "Client",
            "Phone",
            "Source",
            "Stage",
            "Budget",
            "Priority"
          ],
          rows
        )}
      </div>
    `;
  }

  if (page === "projects") {
    const cards = db.projects
      .map(
        (item) => `
          <div class="card">
            <h3>${item.project_name}</h3>

            <p>${badge(item.stage)}</p>

            <p>
              ${item.platform || "-"}
              •
              ${item.hosting_provider || "-"}
            </p>

            <div
              style="
                height:9px;
                background:var(--line);
                border-radius:20px;
              "
            >
              <div
                style="
                  width:${item.progress || 0}%;
                  height:100%;
                  background:var(--blue);
                  border-radius:20px;
                "
              ></div>
            </div>

            <p>${item.progress || 0}% complete</p>
          </div>
        `
      )
      .join("");

    $("projects").innerHTML = `
      <div class="grid3">
        ${
          cards ||
          '<div class="card">No projects yet.</div>'
        }
      </div>
    `;
  }

  if (page === "billing") {
    const paid = db.invoices.reduce(
      (sum, item) =>
        sum + Number(item.paid_amount || 0),
      0
    );

    const total = db.invoices.reduce(
      (sum, item) =>
        sum + Number(item.total_amount || 0),
      0
    );

    const invoiceRows = db.invoices.map(
      (item) => `
        <tr>
          <td>${item.invoice_number}</td>
          <td>${item.client_id || "-"}</td>
          <td>${fmt(item.total_amount)}</td>
          <td>${fmt(item.paid_amount)}</td>
          <td>${item.due_date || "-"}</td>
          <td>${badge(item.status)}</td>
        </tr>
      `
    );

    const installmentRows = db.installments.map(
      (item) => `
        <tr>
          <td>${item.invoice_id}</td>
          <td>${fmt(item.amount)}</td>
          <td>${item.due_date}</td>
          <td>${item.payment_method || "-"}</td>
          <td>${badge(item.status)}</td>
        </tr>
      `
    );

    $("billing").innerHTML = `
      <div class="kpis">
        <div class="kpi">
          <span>Total invoiced</span>
          <strong>${fmt(total)}</strong>
        </div>

        <div class="kpi">
          <span>Paid</span>
          <strong>${fmt(paid)}</strong>
        </div>

        <div class="kpi">
          <span>Balance</span>
          <strong>${fmt(total - paid)}</strong>
        </div>

        <div class="kpi">
          <span>Installments</span>
          <strong>${db.installments.length}</strong>
        </div>
      </div>

      <div class="grid2">
        <div class="card">
          <h3>Invoices</h3>

          ${table(
            [
              "Invoice",
              "Client",
              "Total",
              "Paid",
              "Due",
              "Status"
            ],
            invoiceRows
          )}
        </div>

        <div class="card">
          <h3>Installments</h3>

          ${table(
            [
              "Invoice",
              "Amount",
              "Due",
              "Method",
              "Status"
            ],
            installmentRows
          )}
        </div>
      </div>
    `;
  }

  if (page === "agents") {
    const rows = db.users.map(
      (item) => `
        <tr>
          <td>
            <b>${item.name}</b>
            <br>
            <small>${item.phone || ""}</small>
          </td>

          <td>${item.email}</td>
          <td>${item.role_name || "Team Member"}</td>
          <td>${item.department || "-"}</td>
          <td>${badge(item.status)}</td>
          <td>${item.last_login_at || "Never"}</td>
        </tr>
      `
    );

    $("agents").innerHTML = `
      <div class="card">
        <h3>Team access</h3>

        ${table(
          [
            "Name",
            "Email",
            "Role",
            "Department",
            "Status",
            "Last login"
          ],
          rows
        )}
      </div>
    `;
  }

  if (page === "services") {
    const cards = db.services
      .map(
        (item) => `
          <div class="card">
            <h3>${item.name}</h3>

            <strong>
              ${
                item.is_custom_price == 1
                  ? "Custom"
                  : fmt(item.base_price)
              }
            </strong>

            <p>
              ${
                item.delivery_days_min
                  ? `${item.delivery_days_min}–${item.delivery_days_max} working days`
                  : "Custom delivery"
              }
            </p>

            <p>${item.payment_terms}</p>

            <small>${item.deliverables}</small>
          </div>
        `
      )
      .join("");

    $("services").innerHTML = `
      <div class="grid3">
        ${cards}
      </div>
    `;
  }

  if (page === "integrations") {
    $("integrations").innerHTML = `
      <div class="grid2">
        <div class="card">
          <h3>Meta Lead Ads</h3>

          <p>
            GitHub Pages cannot receive Meta
            webhooks directly.
          </p>

          <p>
            Connect this frontend to a backend
            service when you move to production.
          </p>
        </div>

        <div class="card">
          <h3>Google Ads Lead Forms</h3>

          <p>
            GitHub Pages cannot receive Google
            webhook POST requests.
          </p>

          <p>
            The current version is a browser-based
            demo using localStorage.
          </p>
        </div>
      </div>
    `;
  }
}

function bars(data) {
  const values = data.length
    ? data
    : [
        { month: "Jan", billed: 400 },
        { month: "Feb", billed: 700 },
        { month: "Mar", billed: 1000 }
      ];

  const max = Math.max(
    ...values.map(
      (item) => Number(item.billed || 0)
    ),
    1
  );

  return `
    <div class="pipeline">
      ${values
        .map(
          (item) => `
            <div class="barcol">
              <b>${fmt(item.billed)}</b>

              <div
                class="bar"
                style="
                  height:${Math.max(
                    10,
                    (Number(item.billed) / max) * 170
                  )}px
                "
              ></div>

              <span>${item.month}</span>
            </div>
          `
        )
        .join("")}
    </div>
  `;
}

function openForm(type) {
  $("modal").classList.remove("hidden");

  $("modalTitle").textContent =
    "Create " + type.slice(0, -1);

  $("dynamicForm").innerHTML =
    fields[type]
      .map(
        ([
          name,
          label,
          inputType = "text",
          options
        ]) => `
          <label
            class="${
              inputType === "textarea"
                ? "full"
                : ""
            }"
          >
            ${label}

            ${
              inputType === "select"
                ? `
                  <select name="${name}">
                    ${options
                      .map(
                        (option) => `
                          <option value="${option}">
                            ${option.replaceAll("_", " ")}
                          </option>
                        `
                      )
                      .join("")}
                  </select>
                `
                : inputType === "textarea"
                  ? `
                    <textarea name="${name}"></textarea>
                  `
                  : `
                    <input
                      name="${name}"
                      type="${inputType}"
                    >
                  `
            }
          </label>
        `
      )
      .join("") +
    `
      <button class="form-submit">
        Save
      </button>
    `;

  $("dynamicForm").onsubmit = (event) => {
    event.preventDefault();

    const record = Object.fromEntries(
      new FormData(event.target)
    );

    record.id = Date.now();

    if (type === "users") {
      record.role_name =
        record.role_id === "1"
          ? "CEO"
          : "Team Member";

      record.last_login_at = "Never";

      delete record.password;

      db.users.unshift(record);
    } else if (type === "invoices") {
      record.total_amount = Number(
        record.total_amount || 0
      );

      record.paid_amount = Number(
        record.paid_amount || 0
      );

      db.invoices.unshift(record);
    } else {
      db[type].unshift(record);
    }

    saveData();

    $("modal").classList.add("hidden");

    toast("Saved successfully");

    render(current);
  };
}

if (
  localStorage.getItem("iwb_demo_logged_in") ===
  "true"
) {
  showApp();
} else {
  showLogin();
}
