# CivicLedger

A responsive, static congressional tracking website for exploring recent votes, members, political funding, and position history.

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## GitHub Pages

The site is ready for direct GitHub Pages deployment. In repository Settings → Pages, select **Deploy from a branch**, choose `feature/civic-tracker`, and set the folder to `/ (root)`.

## Data status

This repository contains a polished demo interface. Names, vote records, funding totals, and committee names shown in the interface are illustrative and should not be presented as verified current congressional data.

For production use, connect authoritative public data sources such as:

- Congress.gov API
- House Clerk and Senate roll-call vote records
- Federal Election Commission data
- ProPublica Congress API
- OpenSecrets / FEC committee reports
