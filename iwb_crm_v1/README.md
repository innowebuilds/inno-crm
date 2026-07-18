# IWB CRM V1 — Web Agency Edition

A deployable PHP/MySQL CRM MVP for Innovative Website Builds.

## Modules
- Secure session login
- Agent/team login access
- Leads and sales pipeline
- Clients database
- Services catalogue
- Website projects and delivery stages
- Billing, invoices and installments
- Dashboard KPIs and revenue chart
- Meta Lead Ads webhook endpoint
- Google Ads lead-form webhook endpoint
- Responsive animated UI using the IWB logo

## Install
1. Create a MySQL database and user.
2. Edit `config/config.php` with the database credentials.
3. Upload all project files.
4. Open `/install.php` once to import the database and create the CEO login.
5. Delete `install.php`.
6. Open `/public/`.

## Security note
This is a deployable MVP foundation, not a fully audited enterprise SaaS. Before selling it commercially, add granular permission policies, CSRF protection, automated backups, email delivery, file scanning, automated tests and a formal security review.
